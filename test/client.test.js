import { test } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';

async function runEditorialFlow(transport) {
  const client = new Client({ name: 'pauta-integration', version: '1.0.0' });
  try {
    await client.connect(transport);
    const { tools } = await client.listTools();
    assert.deepEqual(tools.map(tool => tool.name).sort(), ['find_post_prompts', 'plan_carousel', 'prepare_image_brief', 'prepare_review', 'start_post']);
    const guide = await client.callTool({ name: 'start_post', arguments: { kind: 'projeto' } });
    assert.equal(guide.structuredContent.kind, 'projeto');
    assert.ok(guide.structuredContent.questions.length);
    const text = 'No primeiro teste juntamos os pedidos em uma planilha.\nO próximo passo é ouvir a equipe.';
    const review = await client.callTool({ name: 'prepare_review', arguments: { text } });
    const link = new URL(review.content[0].text);
    assert.deepEqual(JSON.parse(Buffer.from(link.hash.slice(3), 'base64url').toString()), { text });
    const image = await client.callTool({ name: 'prepare_image_brief', arguments: { topic: 'Estúdio de gravura', placement: 'site' } });
    assert.equal(image.structuredContent.aspectRatio, '16:9');
    const carousel = await client.callTool({ name: 'plan_carousel', arguments: {
      topic: 'Como surgiu a gravura', points: [{ title: 'O primeiro corte', body: 'Desenhamos a matriz no papel.' }]
    } });
    assert.equal(carousel.structuredContent.slides.length, 3);
    assert.equal(carousel.structuredContent.slides[1].body, 'Desenhamos a matriz no papel.');
    const news = await client.callTool({ name: 'find_post_prompts', arguments: { id: 'noticias-tech', format: 'carrossel' } });
    assert.match(news.structuredContent.prompt, /fonte primária/);
  } finally {
    await client.close();
  }
}

test('o SDK de referência conclui a conversa via stdio', () =>
  runEditorialFlow(new StdioClientTransport({ command: process.execPath, args: ['bin/pauta-mcp.js'] })));

test('o SDK de referência conclui a conversa via HTTP', async () => {
  const api = spawn(process.execPath, ['server/local.mjs'], { env: { ...process.env, PORT: '0' }, stdio: ['ignore', 'pipe', 'inherit'] });
  const lines = createInterface({ input: api.stdout });
  try {
    const [line] = await once(lines, 'line');
    const address = line.match(/http:\/\/127\.0\.0\.1:\d+/)[0];
    await runEditorialFlow(new StreamableHTTPClientTransport(new URL(address + '/mcp')));
  } finally {
    lines.close();
    api.kill();
  }
});
