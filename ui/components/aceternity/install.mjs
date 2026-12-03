import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';

const registry = 'https://ui.aceternity.com/registry/hero-highlight.json';
const expected = '22ba0ea6a206dfef79d266c296eac3d542df6cbfa1378a977d4986b00f575616';
const upstream = new URL('./upstream.tsx', import.meta.url);
const upstreamHelper = 'import { cn } from "@/lib/utils";';
const localHelper = 'const cn = (...values: (string | undefined)[]) => values.filter(Boolean).join(" ");';
const hash = value => createHash('sha256').update(value).digest('hex');

const cached = await readFile(upstream, 'utf8').catch(error => {
  if (error.code !== 'ENOENT') throw error;
  return '';
});

// The license permits distributing the finished application; each checkout obtains the component from its publisher.
if (hash(cached.replace(localHelper, upstreamHelper)) !== expected) {
  const response = await fetch(registry, { signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error('Registro Aceternity indisponível: ' + response.status);
  const { files } = await response.json();
  const source = files.find(file => file.path === 'components/ui/hero-highlight.tsx')?.content;
  if (typeof source !== 'string' || hash(source) !== expected) {
    throw new Error('A versão de Hero Highlight mudou no registro. Confira a fonte antes de atualizar o digest.');
  }
  await writeFile(upstream, source.replace(upstreamHelper, localHelper));
}
