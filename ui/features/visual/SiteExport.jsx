import { useState } from 'react';
import { PackageOpen } from 'lucide-react';
import { download, drawArtwork } from './artwork.js';

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[char]);
}

function pageHtml(page, alt) {
  const title = escapeHtml(page.title.trim());
  const body = escapeHtml(page.body.trim());
  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${title || 'Capa do site'}</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #191919; color: white; font: 1rem/1.55 system-ui, sans-serif; }
    figure { position: relative; max-width: 100rem; margin: auto; }
    img { display: block; width: 100%; height: auto; }
    figcaption { padding: clamp(1rem,4vw,4rem); background: #191919; overflow-wrap: anywhere; }
    h1 { margin: 0; line-height: 1.08; font-size: clamp(2rem,5vw,5rem); }
    p { max-width: 62ch; margin: .7rem 0 0; white-space: pre-line; }
    @media (min-width: 48rem) {
      figcaption { position: absolute; inset: auto 0 0; background: linear-gradient(transparent,rgba(0,0,0,.94)); padding-top: 12%; }
    }
  </style>
</head>
<body>
  <main>
    <figure>
      <img src="capa-960.webp" srcset="capa-640.webp 640w, capa-960.webp 960w, capa-1600.webp 1600w"
        sizes="(min-width: 1600px) 1600px, 100vw" width="1600" height="900" fetchpriority="high" alt="${escapeHtml(alt)}">
      ${title || body ? '<figcaption>' + (title ? '<h1>' + title + '</h1>' : '') + (body ? '<p>' + body + '</p>' : '') + '</figcaption>' : ''}
    </figure>
  </main>
</body>
</html>
`;
}

async function siteArchive(page, source, alt) {
  const { zipSync, strToU8 } = await import('fflate');
  const frame = await drawArtwork({ ...page, title: '', body: '' }, source, 'site', 1, 1);
  const files = { 'index.html': strToU8(pageHtml(page, alt)) };
  for (const width of [640, 960, 1600]) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = width * 9 / 16;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(frame, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/webp', .82));
    if (blob?.type !== 'image/webp') throw new Error('WebP indisponível');
    files['capa-' + width + '.webp'] = new Uint8Array(await blob.arrayBuffer());
    canvas.width = canvas.height = 0;
  }
  frame.width = frame.height = 0;
  return new Blob([zipSync(files, { level: 0 })], { type: 'application/zip' });
}

export function SiteExport({ page, source, alt }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function save() {
    setBusy(true); setError('');
    try { download(await siteArchive(page, source, alt), 'pauta-capa-site.zip'); }
    catch { setError('O pacote não pôde ser gerado. Tente novamente ou baixe a imagem em PNG.'); }
    finally { setBusy(false); }
  }
  return <>
    <button className="vs-upload" type="button" disabled={busy} onClick={save}>
      <PackageOpen aria-hidden="true" />{busy ? 'Preparando o pacote…' : 'Baixar HTML e imagens WebP'}
    </button>
    {error && <p role="alert">{error}</p>}
  </>;
}
