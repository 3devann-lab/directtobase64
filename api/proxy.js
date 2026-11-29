// haiii, this lil edge function fetches the audio for u so the browser
// doesn't get blocked by CORS :3
export const config = { runtime: 'edge' };

const PRIVATE_HOST = /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.|0\.|\[?::1\]?$|\[?f[cd])/i;

export default async function handler(req) {
  const target = new URL(req.url).searchParams.get('url');
  if (!target) return text('missing ?url=', 400);

  let url;
  try {
    url = new URL(target);
  } catch {
    return text('that is not a valid url', 400);
  }
  if (!/^https?:$/.test(url.protocol)) return text('only http/https links pls', 400);
  if (PRIVATE_HOST.test(url.hostname)) return text('that host is not allowed', 400);

  let upstream;
  try {
    upstream = await fetch(url, { redirect: 'follow', headers: { 'User-Agent': 'audio-to-base64' } });
  } catch (e) {
    return text('could not reach that link: ' + e.message, 502);
  }
  if (!upstream.ok) return text(`the link returned HTTP ${upstream.status}`, 502);

  const headers = new Headers({
    'Content-Type': upstream.headers.get('content-type') || 'application/octet-stream',
    'Cache-Control': 'no-store',
  });
  const len = upstream.headers.get('content-length');
  if (len) headers.set('Content-Length', len);
  return new Response(upstream.body, { status: 200, headers });
}

function text(msg, status) {
  return new Response(msg, { status, headers: { 'Content-Type': 'text/plain' } });
}
