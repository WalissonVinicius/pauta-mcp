import { createServer } from 'node:http';
import { Readable } from 'node:stream';
import { createApi } from '../supabase/functions/pauta-api/api.js';

const port = Number(process.env.PORT || 4319);
const handle = createApi(process.env.PAUTA_REVIEW_URL || 'http://127.0.0.1:4320/');

const server = createServer(async (incoming, outgoing) => {
  try {
    const method = incoming.method;
    const url = new URL(incoming.url, 'http://127.0.0.1:' + port);
    const init = { method, headers: incoming.headers };
    if (method !== 'GET' && method !== 'HEAD') {
      init.body = Readable.toWeb(incoming);
      init.duplex = 'half';
    }
    const result = await handle(new Request(url, init));
    outgoing.writeHead(result.status, Object.fromEntries(result.headers));
    outgoing.end(Buffer.from(await result.arrayBuffer()));
  } catch {
    outgoing.writeHead(400);
    outgoing.end();
  }
});
server.listen(port, '127.0.0.1', () => {
  console.log('API local do Pauta em http://127.0.0.1:' + server.address().port);
});
