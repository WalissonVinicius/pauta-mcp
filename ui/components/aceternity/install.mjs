import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';

const components = [
  ['hero-highlight', 'upstream.tsx', '22ba0ea6a206dfef79d266c296eac3d542df6cbfa1378a977d4986b00f575616'],
  ['focus-cards', 'focus-cards.tsx', '545e481dfd448b33508770ab661878382f45636cb1e0fe77e623d408bc35ebec'],
  ['bento-grid', 'bento-grid.tsx', 'a3cdb12c2f3183385859da768cd5a66a4024dd017230fb278b8f2d2acf85c730'],
  ['background-beams', 'background-beams.tsx', 'a6cb4847ec4af2602d523b34eb1d3fd991f1b47b803635b114fc8313199f3682'],
];
const upstreamHelper = 'import { cn } from "@/lib/utils";';
const localHelper = 'const cn = (...values: (string | undefined)[]) => values.filter(Boolean).join(" ");';
const upstreamCaption = 'text-xl md:text-2xl font-medium bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-200';
const localCaption = 'pauta-reference-active-title';
const upstreamImage = 'src={card.src}';
const localImage = 'src={card.src} width={180} height={224} loading="lazy"';
const hash = value => createHash('sha256').update(value).digest('hex');

// The license permits distributing the finished application; each checkout obtains the component from its publisher.
for (const [name, filename, expected] of components) {
  const registry = 'https://ui.aceternity.com/registry/' + name + '.json';
  const upstream = new URL(filename, import.meta.url);
  const cached = await readFile(upstream, 'utf8').catch(error => {
    if (error.code !== 'ENOENT') throw error;
    return '';
  });
  let source = cached.replace(localHelper, upstreamHelper).replace(localCaption, upstreamCaption).replace(localImage, upstreamImage);
  if (hash(source) !== expected) {
    const response = await fetch(registry, { signal: AbortSignal.timeout(20000) });
    if (!response.ok) throw new Error('Registro Aceternity indisponível: ' + response.status);
    const { files } = await response.json();
    source = files.find(file => file.path === 'components/ui/' + name + '.tsx')?.content;
    if (typeof source !== 'string' || hash(source) !== expected) {
      throw new Error('A fonte de ' + name + ' mudou no registro. Confira antes de atualizar o digest.');
    }
  }
  const local = source.replace(upstreamHelper, localHelper).replace(upstreamCaption, localCaption).replace(upstreamImage, localImage);
  if (local !== cached) await writeFile(upstream, local);
}
