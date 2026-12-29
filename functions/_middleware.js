// Protect private dashboard HTML on custom domains, pages.dev and preview aliases.
// This is server-side authorization; no secret is embedded in the built site.
const privateHeaders = {
  'Cache-Control': 'private, no-store, max-age=0',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
};

export async function onRequest({ request, env, next }) {
  let path;
  try {
    path = decodeURIComponent(new URL(request.url).pathname).replace(/\\/g, '/').replace(/\/{2,}/g, '/');
  } catch {
    return new Response('Invalid URL', { status: 400, headers: privateHeaders });
  }
  if (!/^\/monitor(?:\/|\.|$)/i.test(path)) return next();

  const expected = env.MONITOR_PAGE_PASSWORD;
  let username = '', password = '';
  const header = request.headers.get('Authorization') || '';
  if (header.startsWith('Basic ')) {
    try {
      const credentials = atob(header.slice(6));
      const separator = credentials.indexOf(':');
      if (separator !== -1) {
        username = credentials.slice(0, separator);
        password = credentials.slice(separator + 1);
      }
    } catch { /* Malformed credentials remain unauthorized. */ }
  }
  let authorized = false;
  if (expected && username === 'admin' && password.length <= 512) {
    const encoder = new TextEncoder();
    const [a, b] = await Promise.all([
      crypto.subtle.digest('SHA-256', encoder.encode(password)),
      crypto.subtle.digest('SHA-256', encoder.encode(expected)),
    ]);
    const left = new Uint8Array(a), right = new Uint8Array(b);
    let difference = 0;
    for (let i = 0; i < left.length; i++) difference |= left[i] ^ right[i];
    authorized = difference === 0;
  }
  if (!authorized) {
    return new Response('Private administration area. Sign in with your administrator credentials.', {
      status: 401,
      headers: { ...privateHeaders, 'Content-Type': 'text/plain; charset=utf-8', 'WWW-Authenticate': 'Basic realm="Nixia private monitor", charset="UTF-8"' },
    });
  }
  const upstream = await next();
  const response = new Response(upstream.body, upstream);
  for (const [key, value] of Object.entries(privateHeaders)) response.headers.set(key, value);
  return response;
}
