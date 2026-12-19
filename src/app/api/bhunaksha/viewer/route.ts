import { NextRequest, NextResponse } from 'next/server';
import https from 'node:https';
import { constants } from 'node:crypto';
import { DEFAULT_BHUNAKSHA_GIS_CODE } from '@/lib/bhunaksha-map';

const BASE = 'https://bhunakshahp.nic.in/bhunakshaserver';
const BROWSER_HEADERS = {
  Accept: 'application/json, text/plain, */*',
  Origin: 'https://bhunakshahp.nic.in',
  Referer: 'https://bhunakshahp.nic.in/home',
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36',
};

function diagnosticCode(error: unknown): string {
  let current: unknown = error;
  for (let depth = 0; depth < 4 && current instanceof Error; depth += 1) {
    const candidate = current as Error & { code?: unknown; cause?: unknown };
    if (typeof candidate.code === 'string' && candidate.code) {
      return candidate.code.replace(/[^A-Z0-9_-]/gi, '_').slice(0, 64);
    }
    current = candidate.cause;
  }
  const message = error instanceof Error ? error.message : 'UNKNOWN';
  return message.replace(/[^A-Z0-9_-]/gi, '_').slice(0, 64) || 'UNKNOWN';
}

function requestJson<T>(url: string, method: 'GET' | 'POST' = 'GET', body = '', contentType?: string): Promise<T> {
  return new Promise((resolve, reject) => {
    const headers: Record<string, string> = { ...BROWSER_HEADERS };
    if (contentType) headers['Content-Type'] = contentType;
    if (body) headers['Content-Length'] = String(Buffer.byteLength(body));
    const startedAt = Date.now();
    const endpoint = new URL(url).pathname;
    const logStage = (event: string, details: Record<string, unknown> = {}) => {
      console.info('BhuNaksha upstream connection', {
        endpoint,
        method,
        event,
        elapsedMs: Date.now() - startedAt,
        ...details,
      });
    };
    const request = https.request(url, {
      method,
      headers,
      timeout: 20_000,
      secureOptions: constants.SSL_OP_LEGACY_SERVER_CONNECT,
      minVersion: 'TLSv1.2',
      maxVersion: 'TLSv1.2',
    }, (response) => {
      logStage('response', { statusCode: response.statusCode });
      let text = '';
      response.setEncoding('utf8');
      response.on('data', (chunk) => { text += chunk; });
      response.on('end', () => {
        if (!response.statusCode || response.statusCode < 200 || response.statusCode >= 300) {
          reject(new Error(`HTTP_${response.statusCode ?? 0}`)); return;
        }
        try { resolve(JSON.parse(text) as T); } catch { reject(new Error('INVALID_JSON')); }
      });
    });
    request.on('socket', (socket) => {
      socket.on('lookup', (error, address, family) => {
        logStage('dns_lookup', {
          error: error ? diagnosticCode(error) : null,
          address: address || null,
          family: family || null,
        });
      });
      socket.on('connect', () => {
        logStage('tcp_connected', {
          remoteAddress: socket.remoteAddress || null,
          remoteFamily: socket.remoteFamily || null,
          remotePort: socket.remotePort || null,
        });
      });
      socket.on('secureConnect', () => {
        const tlsSocket = socket as import('node:tls').TLSSocket;
        logStage('tls_connected', {
          authorized: tlsSocket.authorized,
          authorizationError: tlsSocket.authorizationError || null,
          protocol: tlsSocket.getProtocol() || null,
        });
      });
    });
    request.on('timeout', () => {
      logStage('timeout');
      request.destroy(new Error('TIMEOUT'));
    });
    request.on('error', (error) => {
      logStage('request_error', { code: diagnosticCode(error) });
      reject(error);
    });
    request.end(body);
  });
}

export async function GET(request: NextRequest) {
  const gisCode = request.nextUrl.searchParams.get('gisCode')?.trim() ?? '';
  const plot = request.nextUrl.searchParams.get('plot')?.trim() ?? '';
  const view = request.nextUrl.searchParams.get('view');
  // BhuNaksha codes are district (2) + tehsil/sub-tehsil (2) + village (6).
  if (!/^\d{10}$/.test(gisCode)) return NextResponse.json({ error: 'Invalid BhuNaksha code' }, { status: 400 });
  try {
    const plotsUrl = `${BASE}/masterdata/getPlotNosByBhucode?bhucode=${encodeURIComponent(gisCode)}`;
    if (view === 'plots') {
      try {
        const plots = await requestJson<unknown>(plotsUrl);
        if (!Array.isArray(plots)) {
          console.error('BhuNaksha village availability failed', { stage: 'plots_response', code: 'INVALID_PLOTS_SHAPE' });
          return NextResponse.json({ error: 'BhuNaksha village availability response was invalid', stage: 'plots_response', code: 'INVALID_PLOTS_SHAPE' }, { status: 502 });
        }
        return NextResponse.json({ plots });
      } catch (error) {
        const code = diagnosticCode(error);
        console.error('BhuNaksha village availability request failed', { stage: 'plots_request', code });
        return NextResponse.json({ error: 'BhuNaksha village availability request failed', stage: 'plots_request', code }, { status: 502 });
      }
    }

    const form = new URLSearchParams({ gisLevels: `${gisCode.slice(0, 2)},${gisCode.slice(2, 4)},${gisCode.slice(4, 10)}` });
    const plotBody = new URLSearchParams({ giscode: gisCode, plotno: plot }).toString();
    const [extentResult, plotsResult, attributionResult, plotResult] = await Promise.allSettled([
      requestJson<{ xmin: number; ymin: number; xmax: number; ymax: number; crs?: string }>(`${BASE}/MapInfo/getVVVVExtentGeoref`, 'POST', form.toString(), 'application/x-www-form-urlencoded;charset=UTF-8'),
      view === 'canvas' ? Promise.resolve([]) : requestJson<unknown>(plotsUrl),
      view === 'canvas'
        ? Promise.resolve({ attribution: '' })
        : requestJson<{ attribution?: string }>(`${BASE}/masterdata/getAttributionInfo?gisCode=${encodeURIComponent(gisCode)}`, 'POST', '{}', 'application/json'),
      plot
        ? requestJson<{ minx: number; miny: number; maxx: number; maxy: number; id: string; kide: string }>(`${BASE}/MapInfo/getPlotByPlotNo`, 'POST', plotBody, 'application/x-www-form-urlencoded;charset=UTF-8')
        : Promise.resolve(null),
    ]);
    if (extentResult.status === 'rejected') {
      const code = diagnosticCode(extentResult.reason);
      console.error('BhuNaksha extent request failed', { stage: 'extent_connection', code });
      return NextResponse.json({ error: 'BhuNaksha extent request failed', stage: 'extent_connection', code }, { status: 502 });
    }
    const extent = extentResult.value;
    const plots = plotsResult.status === 'fulfilled' ? plotsResult.value : [];
    const attribution = attributionResult.status === 'fulfilled' ? attributionResult.value : {};
    if (![extent.xmin, extent.ymin, extent.xmax, extent.ymax].every(Number.isFinite)) throw new Error('invalid_extent');
    const selectedPlot = plotResult.status === 'fulfilled' ? plotResult.value : null;
    const data = { extent, plots: Array.isArray(plots) ? plots : [], selectedPlot, attribution: attribution.attribution ?? '', gisCode };
    if (view === 'canvas' && gisCode === DEFAULT_BHUNAKSHA_GIS_CODE && !plot) {
      // Reuse the default public map viewport across visits. Selected parcels always load fresh.
      return NextResponse.json(data, {
        headers: { 'Vercel-CDN-Cache-Control': 's-maxage=300, stale-while-revalidate=60' },
      });
    }
    return NextResponse.json(data);
  } catch (error) {
    const code = diagnosticCode(error);
    console.error('BhuNaksha viewer request failed', { stage: 'viewer', code });
    return NextResponse.json({ error: 'BhuNaksha viewer is temporarily unavailable', stage: 'viewer', code }, { status: 502 });
  }
}
