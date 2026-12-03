import { handleMcp } from './mcp.js';

function failure(status, code, error) {
  return Response.json({ code, error }, { status });
}

export function createApi(reviewUrl) {
  const reviewOrigin = new URL(reviewUrl).origin;

  async function route(request) {
    const path = new URL(request.url).pathname.replace(/^\/(?:functions\/v1\/)?pauta-api(?=\/|$)/, '');
    if (!['/mcp', '/health'].includes(path)) return failure(404, 'not_found', 'Rota inexistente.');
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: {
          'access-control-allow-methods': path === '/mcp' ? 'POST, OPTIONS' : 'GET, OPTIONS',
          'access-control-allow-headers': 'accept, content-type, mcp-protocol-version'
        }
      });
    }
    if (path === '/health') {
      return request.method === 'GET' ? Response.json({ ok: true }) : failure(405, 'method_not_allowed', 'Método inválido.');
    }
    return handleMcp(request, reviewUrl);
  }

  return async function handle(request) {
    const origin = request.headers.get('origin');
    let response;
    try {
      response = origin && origin !== reviewOrigin
        ? failure(403, 'origin_forbidden', 'Origem não autorizada.')
        : await route(request);
    } catch {
      response = failure(500, 'internal_error', 'Não foi possível concluir a solicitação.');
    }
    const headers = new Headers(response.headers);
    headers.set('cache-control', 'no-store');
    headers.set('x-content-type-options', 'nosniff');
    headers.append('vary', 'Origin');
    if (origin === reviewOrigin) headers.set('access-control-allow-origin', origin);
    return new Response(response.body, { status: response.status, headers });
  };
}
