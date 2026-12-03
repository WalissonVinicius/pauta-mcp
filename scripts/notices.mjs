import { copyFile, mkdir } from 'node:fs/promises';

const target = 'dist/licenses/';
await mkdir(target, { recursive: true });
for (const source of [
  'ui/components/licenses/react-bits.txt',
  'ui/components/licenses/magic-ui.txt',
  'ui/components/licenses/rare-ui.txt',
  'ui/components/licenses/componentry.txt',
  'web/assets/fonts/instrument-sans-OFL.txt'
]) {
  await copyFile(source, target + source.split('/').at(-1));
}
await copyFile('node_modules/@paper-design/shaders-react/NOTICE', target + 'paper-shaders-NOTICE.txt');
await copyFile('node_modules/@paper-design/shaders-react/LICENSE', target + 'paper-shaders-LICENSE.txt');
await copyFile('ui/components/aceternity/NOTICE.md', target + 'aceternity.md');
await copyFile('ui/features/workshop/NOTICE.md', target + 'workshop.md');
await copyFile('ui/features/revision/NOTICE.md', target + 'revision.md');
await copyFile('ui/features/visual/NOTICE.md', target + 'estudio-visual.md');
await copyFile('ui/components/skullet/LICENSE.txt', target + 'skullet.txt');
