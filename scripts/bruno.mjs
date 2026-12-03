import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { createInterface } from 'node:readline';

const root = resolve(import.meta.dirname, '..');
const require = createRequire(import.meta.url);
const manifest = require.resolve('@usebruno/cli/package.json');
const cli = join(dirname(manifest), require(manifest).bin.bru);
const api = spawn(process.execPath, ['server/local.mjs'], {
  cwd: root, env: { ...process.env, PORT: '0', PAUTA_REVIEW_URL: 'http://127.0.0.1:4320/' }, stdio: ['ignore', 'pipe', 'inherit']
});
const lines = createInterface({ input: api.stdout });
try {
  const [line] = await Promise.race([
    once(lines, 'line'),
    once(api, 'exit').then(() => { throw new Error('A API encerrou antes dos testes.'); })
  ]);
  const base = line.match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];
  if (!base || !new URL(base).port || !(await fetch(base + '/health')).ok) throw new Error('A API de teste não iniciou.');
  const bru = spawn(process.execPath, [cli, 'run', '--env', 'Local', '--env-var', 'baseUrl=' + base, '--bail'], {
    cwd: join(root, 'bruno'), stdio: 'inherit'
  });
  const [code] = await once(bru, 'exit');
  process.exitCode = code ?? 1;
} finally {
  lines.close();
  api.kill();
}
