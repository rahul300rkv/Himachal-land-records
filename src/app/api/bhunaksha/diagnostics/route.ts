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
  socketError?: string;
  tlsVersion?: string;
  cipher?: string;
};

function probe(path: string, method: 'GET' | 'POST', body = '', contentType?: string, tlsVersion: 'default' | 'TLSv1.2' | 'TLSv1.3' = 'default'): Promise<ProbeResult> {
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
    let finished = false;
    const finish = (error?: string) => {
      if (finished) return;
      finished = true;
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
      ...(tlsVersion === 'default' ? {} : { minVersion: tlsVersion, maxVersion: tlsVersion }),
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
      socket.on('error', (error) => {
        const err = error as NodeJS.ErrnoException;
        result.socketError = `${err.code || err.name || 'SOCKET_ERROR'}: ${err.message}`.slice(0, 240);
        console.warn('BhuNaksha diagnostic socket error', { endpoint: path, tlsVersion, code: err.code || err.name, message: err.message });
      });
      socket.on('secureConnect', () => {
        result.tls = true;
        const tlsSocket = socket as import('node:tls').TLSSocket;
        result.tlsVersion = tlsSocket.getProtocol() || undefined;
        result.cipher = tlsSocket.getCipher()?.name;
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
  if (!/^\\d{10}$/.test(gisCode)) {
    return NextResponse.json({ error: 'Provide a valid 10-digit gisCode' }, { status: 400 });
  }

  const extentBody = new URLSearchParams({
    gisLevels: `${gisCode.slice(0, 2)},${gisCode.slice(2, 4)},${gisCode.slice(4, 10)}`,
  }).toString();

  // Compare default and forced TLS versions, then test the exact extent POST over TLS 1.2.
  const hostProbe = await probe('/', 'GET');
  const tls12Probe = await probe('/', 'GET', '', undefined, 'TLSv1.2');
  const tls13Probe = await probe('/', 'GET', '', undefined, 'TLSv1.3');
  const extentProbe = await probe(
    '/bhunakshaserver/MapInfo/getVVVVExtentGeoref',
    'POST',
    extentBody,
    'application/x-www-form-urlencoded;charset=UTF-8',
  );
  const extentTls12Probe = await probe(
    '/bhunakshaserver/MapInfo/getVVVVExtentGeoref',
    'POST',
    extentBody,
    'application/x-www-form-urlencoded;charset=UTF-8',
    'TLSv1.2',
  );

  return NextResponse.json({
    host: hostProbe,
    forcedTls12: tls12Probe,
    forcedTls13: tls13Probe,
    extent: extentProbe,
    extentForcedTls12: extentTls12Probe,
    interpretation: {
      hostTlsFailed: !hostProbe.tls,
      tls12Works: tls12Probe.tls,
      tls13Works: tls13Probe.tls,
      hostResponded: hostProbe.response,
      extentTlsFailed: !extentProbe.tls,
      extentRequestSent: extentProbe.requestSent,
      extentResponded: extentProbe.response,
      extentTls12Works: extentTls12Probe.tls,
      extentTls12RequestSent: extentTls12Probe.requestSent,
      extentTls12Responded: extentTls12Probe.response,
    },
  }, { headers: { 'Cache-Control': 'no-store' } });
}
