import test from 'node:test';
import assert from 'node:assert/strict';
import { createApi } from '../supabase/functions/pauta-api/api.js';

const review = 'https://pauta.example/revisar/';
const api = createApi(review);
const call = (path, init) => api(new Request('https://api.example' + path, init));

test('serve a rota local e os caminhos da Edge Function', async () => {
  for (const path of ['/health', '/pauta-api/health', '/functions/v1/pauta-api/health']) {
    const response = await call(path);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { ok: true });
    assert.equal(response.headers.get('cache-control'), 'no-store');
  }
});

test('aceita o frontend configurado e clientes sem Origin', async () => {
  const response = await call('/mcp', { method: 'OPTIONS', headers: { origin: 'https://pauta.example' } });
  assert.equal(response.status, 204);
  assert.equal(response.headers.get('access-control-allow-origin'), 'https://pauta.example');
  const other = await call('/mcp', { method: 'OPTIONS', headers: { origin: 'https://outro.example' } });
  assert.equal(other.status, 403);
  assert.equal(other.headers.has('access-control-allow-origin'), false);
  const post = await call('/mcp', { method: 'POST', headers: { origin: 'https://outro.example' } });
  assert.equal(post.status, 403);
  assert.equal((await post.json()).code, 'origin_forbidden');
});

test('rejeita corpos grandes com e sem o tamanho declarado', async () => {
  const body = 'x'.repeat(32 * 1024 + 1);
  for (const headers of [{}, { 'content-length': String(body.length) }]) {
    const response = await call('/mcp', { method: 'POST', headers: { ...headers, 'content-type': 'application/json' }, body });
    assert.equal(response.status, 413);
    assert.equal((await response.json()).error.code, -32600);
  }
});

test('a API não tem rotas de conta, armazenagem ou publicação', async () => {
  for (const path of ['/publish', '/auth/start', '/auth/finish', '/session', '/drafts']) {
    const response = await call(path, { method: 'POST' });
    assert.equal(response.status, 404);
  }
  assert.equal((await call('/health', { method: 'POST' })).status, 405);
});
