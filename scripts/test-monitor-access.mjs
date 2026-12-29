import assert from 'node:assert/strict';
import { webcrypto } from 'node:crypto';
import { onRequest } from '../functions/_middleware.js';
if (!globalThis.crypto) globalThis.crypto = webcrypto;
const password = 'local-test-password-not-for-production';
let served = 0;
async function request(path, authorization, configured = true, method = 'GET') {
  return onRequest({
    request: new Request(`https://site.example${path}`, { method, headers: authorization ? { Authorization: authorization } : {} }),
    env: configured ? { MONITOR_PAGE_PASSWORD: password } : {},
    next: async () => { served++; return new Response('<h1>Private dashboard</h1>'); },
  });
}
const basic=(user,pass)=>'Basic '+btoa(`${user}:${pass}`);
for(const path of ['/monitor','/monitor/','/monitor/index.html','/%6donitor/','//monitor/','/MONITOR/']) {
  const r=await request(path);assert.equal(r.status,401,path);assert(!((await r.text()).includes('<h1>')));assert.match(r.headers.get('X-Robots-Tag'),/noindex/);assert.match(r.headers.get('Cache-Control'),/no-store/);
}
assert.equal(served,0);
for(const auth of ['Basic !!!',basic('admin','wrong'),basic('customer',password),'Bearer '+password]) assert.equal((await request('/monitor/',auth)).status,401);
assert.equal((await request('/monitor/',basic('admin',password),false)).status,401);
assert.equal((await request('/monitor/',undefined,true,'HEAD')).status,401);
const authorized=await request('/monitor/',basic('admin',password));assert.equal(authorized.status,200);assert.match(await authorized.text(),/Private dashboard/);assert.match(authorized.headers.get('Cache-Control'),/no-store/);
for(const path of ['/','/products/','/contact/','/api/analytics']) assert.equal((await request(path)).status,200);
console.log('PASS: protected dashboard routes/encoded aliases, missing/wrong credentials, missing secret fails closed, authorized access, no-cache/noindex and public page passthrough.');
