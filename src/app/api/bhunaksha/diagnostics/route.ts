import { NextRequest, NextResponse } from 'next/server';
import https from 'node:https';
import { constants } from 'node:crypto';

export const dynamic = 'force-dynamic';

const HOST = 'https://bhunakshahp.nic.in';
const HEADERS = {
  Accept: 'application/json, text/plain, */*',
  Origin: HOST,
  Referer: HOST + '/home',
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36',
};

type ProbeResult = {
  endpoint: string;
  method: string;
  elapsedMs: number;
  dns: boolean;
  tcp: boolean;
  tls: boolean;
  requestSent: boolean;
  response: boolean;
  statusCode?: number;
  error?: string;
};

function probe(path: string, method: 'GET' | 'POST', body = '', contentType?: string): Promise<ProbeResult> {
  return new Promise((resolve) => {
    const startedAt = Date.now();
    const result: ProbeResult = {
      endpoint: path,
      method,
      elapsedMs: 0,
      dns: false,
      tcp: false,
      tls: false,
      requestSent: false,
      response: false,
    };
    const finish = (error?: string) => {
      result.elapsedMs = Date.now() - startedAt;
      if (error) result.error = error;
      console.info('BhuNaksha diagnostic probe result', result);
      resolve(result);
    };
    const headers: Record<string, string> = { ...HEADERS };
    if (contentType) headers['Content-Type'] = contentType;
    if (body) headers['Content-Length'] = String(Buffer.byteLength(body));

    const request = https.request(new URL(path, HOST), {
      method,
      headers,
      timeout: 20_000,
      secureOptions: constants.SSL_OP_LEGACY_SERVER_CONNECT,
    }, (response) => {
      result.response = true;
      result.statusCode = response.statusCode;
      response.resume();
      response.on('end', () => finish());
      response.on('error', (error) => finish((error as NodeJS.ErrnoException).code || error.name));
    });

    request.on('socket', (socket) => {
      socket.on('lookup', (error) => {
        result.dns = !error;
        if (error) console.warn('BhuNaksha diagnostic DNS error', (error as NodeJS.ErrnoException).code || error.message);
      });
      socket.on('connect', () => { result.tcp = true; });
      socket.on('secureConnect', () => {
        result.tls = true;
        const tlsSocket = socket as import('node:tls').TLSSocket;
        if (!tlsSocket.authorized) {
          console.warn('BhuNaksha diagnostic TLS authorization', tlsSocket.authorizationError || 'UNAUTHORIZED');
        }
      });
    });
    request.on('finish', () => { result.requestSent = true; });
    request.on('timeout', () => {
      request.destroy(Object.assign(new Error('TIMEOUT'), { code: 'TIMEOUT' }));
    });
    request.on('error', (error) => {
      const code = (error as NodeJS.ErrnoException).code || error.name || 'UNKNOWN';
      finish(code);
    });
    request.end(body);
  });
}

export async function GET(request: NextRequest) {
  const gisCode = request.nextUrl.searchParams.get('gisCode')?.trim() ?? '';
  if (!/^\d{10}$/.test(gisCode)) {
    return NextResponse.json({ error: 'Provide a valid 10-digit gisCode' }, { status: 400 });
  }

  const extentBody = new URLSearchParams({
    gisLevels: `${gisCode.slice(0, 2)},${gisCode.slice(2, 4)},${gisCode.slice(4, 10)}`,
  }).toString();

  // First test basic HTTPS/TLS to the host, then the exact extent POST used by the viewer.
  const hostProbe = await probe('/', 'GET');
  const extentProbe = await probe(
    '/bhunakshaserver/MapInfo/getVVVVExtentGeoref',
    'POST',
    extentBody,
    'application/x-www-form-urlencoded;charset=UTF-8',
  );

  return NextResponse.json({
    host: hostProbe,
    extent: extentProbe,
    interpretation: {
      hostTlsFailed: !hostProbe.tls,
      hostResponded: hostProbe.response,
      extentTlsFailed: !extentProbe.tls,
      extentRequestSent: extentProbe.requestSent,
      extentResponded: extentProbe.response,
    },
  }, { headers: { 'Cache-Control': 'no-store' } });
}
