export const sizes = { post: [1080, 1350], site: [1600, 900] };

async function withImage(source, callback) {
  const file = source instanceof Blob;
  const url = file ? URL.createObjectURL(source) : source;
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    return await callback(image);
  } finally {
    if (file) URL.revokeObjectURL(url);
  }
}

function toBlob(canvas, type, quality) {
  return new Promise((resolve, reject) => canvas.toBlob(blob => {
    if (blob) resolve(blob);
    else reject(new Error('O navegador não pôde criar o arquivo de imagem.'));
  }, type, quality));
}

export async function preparePhoto(file) {
  if (file.size > 12 * 1024 * 1024) throw new Error('Escolha uma imagem de até 12 MB.');
  const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const hex = [...bytes].map(byte => byte.toString(16).padStart(2, '0')).join('');
  if (!(hex.startsWith('ffd8ff') || hex.startsWith('89504e470d0a1a0a') ||
        (hex.startsWith('52494646') && hex.slice(16) === '57454250'))) {
    throw new Error('Escolha uma imagem PNG, JPG ou WebP.');
  }
  return withImage(file, async image => {
    const { naturalWidth: width, naturalHeight: height } = image;
    if (width * height > 60000000) throw new Error('Reduza a imagem para até 60 megapixels.');
    const scale = Math.min(1, 1920 / Math.max(width, height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    const context = canvas.getContext('2d');
    context.fillStyle = '#181916';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    return toBlob(canvas, 'image/jpeg', .92);
  });
}

const font = (weight, size) => weight + ' ' + size + 'px Arial, Helvetica, sans-serif';

function lines(context, text, maxWidth) {
  const result = [];
  for (const paragraph of text.trim().split(/\s*\n+\s*/)) {
    let line = '';
    for (const word of paragraph.split(/\s+/).filter(Boolean)) {
      if (line && context.measureText(line + ' ' + word).width > maxWidth) {
        result.push(line);
        line = '';
      }
      for (const letter of (line ? ' ' : '') + word) {
        if (line && context.measureText(line + letter).width > maxWidth) {
          result.push(line);
          line = '';
        }
        line += letter;
      }
    }
    if (line) result.push(line);
  }
  return result;
}

function textLayout(context, page, width, height) {
  let size = Math.round(Math.min(width * .088, height * .098));
  while (size >= 12) {
    const bodySize = Math.round(size * .48);
    context.font = font(700, size);
    const title = lines(context, page.title, width * .86);
    context.font = font(400, bodySize);
    const body = lines(context, page.body, width * .84);
    const gap = title.length && body.length ? size * .28 : 0;
    const total = title.length * size * 1.04 + gap + body.length * bodySize * 1.29;
    if (total <= height * .67) return { title, body, size, bodySize, gap, total };
    size -= 2;
  }
  throw new Error('Reduza o texto desta página para caber na arte.');
}

export async function drawArtwork(page, source, placement, number, count) {
  const [width, height] = sizes[placement];
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  await withImage(source, image => {
    const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
    const w = image.naturalWidth * scale, h = image.naturalHeight * scale;
    ctx.drawImage(image, (width - w) / 2, (height - h) / 2, w, h);
  });
  if (page.title.trim() || page.body.trim()) {
    const text = textLayout(ctx, page, width, height);
    const inset = width * .067;
    let y = height - inset - text.total;
    const shade = ctx.createLinearGradient(0, Math.max(0, y - height * .2), 0, height);
    shade.addColorStop(0, 'rgba(10,10,10,0)');
    shade.addColorStop(.5, 'rgba(10,10,10,.68)');
    shade.addColorStop(1, 'rgba(10,10,10,.92)');
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = '#ffffff';
    ctx.textBaseline = 'top';
    ctx.font = font(700, text.size);
    for (const line of text.title) {
      ctx.fillText(line, inset, y);
      y += text.size * 1.04;
    }
    y += text.gap;
    ctx.font = font(400, text.bodySize);
    for (const line of text.body) {
      ctx.fillText(line, inset, y);
      y += text.bodySize * 1.29;
    }
  }
  if (count > 1) {
    const label = number + ' / ' + count;
    ctx.font = font(700, 30);
    const badge = ctx.measureText(label).width + 38;
    ctx.fillStyle = '#1b1c19';
    ctx.fillRect(width - 44 - badge, 44, badge, 54);
    ctx.fillStyle = '#fff';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, width - 44 - badge + 19, 72);
  }
  return canvas;
}

export function png(canvas) {
  return toBlob(canvas, 'image/png');
}

export async function carouselPdf(pages, getSource) {
  const { PDFDocument } = await import('pdf-lib');
  const doc = await PDFDocument.create();
  doc.setTitle(pages[0].title || 'Carrossel');
  doc.setCreator('Pauta');
  doc.setLanguage('pt-BR');
  doc.setSubject(pages.map((page, i) => (i + 1) + '. ' + [page.title, page.alt].filter(Boolean).join(' — ')).join('\n'));
  for (let i = 0; i < pages.length; i++) {
    const canvas = await drawArtwork(pages[i], getSource(pages[i]), 'post', i + 1, pages.length);
    const jpg = await toBlob(canvas, 'image/jpeg', .93);
    const embedded = await doc.embedJpg(await jpg.arrayBuffer());
    const sheet = doc.addPage([432, 540]);
    sheet.drawImage(embedded, { x: 0, y: 0, width: 432, height: 540 });
    canvas.width = canvas.height = 0;
  }
  return new Blob([await doc.save()], { type: 'application/pdf' });
}

export function download(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
