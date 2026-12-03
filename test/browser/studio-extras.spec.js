import { expect, test } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { unzipSync, strFromU8 } from 'fflate';

test('quem ainda não posta pode pedir ideias sobre tecnologia ou personalizar um modelo', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read','clipboard-write']);
  await page.goto('./?prompts=1');
  const library = page.getByRole('dialog', { name: 'Ideias e prompts' });
  await library.getByRole('button', { name: 'Notícias de tecnologia', exact: true }).click();
  await library.getByText('Personalizar público e frequência', { exact: true }).click();
  await library.getByLabel('Quem você quer alcançar?', { exact: false }).fill('Quem está estudando redes.');
  await library.getByRole('button', { name: 'Copiar pedido de ideias' }).click();
  const ideas = await page.evaluate(() => navigator.clipboard.readText());
  expect(ideas).toContain('Notícias de tecnologia');
  expect(ideas).toContain('Quem está estudando redes.');
  expect(ideas.toLowerCase()).toContain('fonte');
  await page.getByRole('button', { name: 'Encontrar uma ideia', exact: true }).click();
  await library.getByRole('button', { name: 'Modelos de post' }).click();
  await library.getByLabel('Buscar modelo').fill('xyz-inexistente');
  await expect(library.getByText('Nenhum modelo encontrado.', {exact:false})).toBeVisible();
  await library.getByRole('button', {name:'Limpar filtros'}).click();
  await library.getByLabel('Buscar modelo').fill('noticias');
  await library.getByLabel('Modelo de publicação', {exact:false}).selectOption('noticias-tech');
  await library.getByLabel('Preparar como').selectOption('carrossel');
  await library.locator('textarea:visible').fill('Quero mostrar uma ferramenta que minha equipe avaliou.');
  await library.getByRole('button', {name:'Copiar prompt do modelo'}).click();
  const prompt = await page.evaluate(() => navigator.clipboard.readText());
  expect(prompt).toContain('Quero mostrar uma ferramenta');
  expect(prompt).toMatch(/cada página/i);
});

test('as texturas podem ser personalizadas e aplicadas sem WebGL', async ({ page }) => {
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(type, ...args) {
      if (type === 'webgl2') return null;
      return get.call(this, type, ...args);
    };
  });
  await page.goto('./?formato=imagem');
  await page.getByRole('button', {name:'Criar fundo', exact:true}).click();
  const dialog = page.getByRole('dialog', {name:'Criar fundo'});
  await dialog.getByLabel('Desenho').selectOption('pontos');
  await dialog.getByLabel('Tinta', {exact:true}).fill('#11ff88');
  await expect(dialog.getByRole('img', {name:'Prévia do fundo de pontos'})).toBeVisible();
  await dialog.getByRole('button', {name:'Aplicar fundo'}).click();
  await expect(dialog).toHaveCount(0);
  await expect(page.getByText('Fundo de pontos', {exact:true})).toBeVisible();
  await page.reload();
  await expect(page.getByText('Fundo de pontos', {exact:true})).toBeVisible();
});

test('a capa de site exporta HTML sem executar o texto do usuário e três WebPs responsivos', async ({ page }) => {
  await page.goto('./?formato=imagem');
  await page.getByLabel('Formato da imagem').selectOption('site');
  const title = 'Nosso <estúdio> & design';
  await page.getByLabel('Título na arte').fill(title);
  const wait = page.waitForEvent('download');
  await page.getByRole('button', {name:'Baixar HTML e imagens WebP'}).click();
  const download = await wait;
  expect(download.suggestedFilename()).toBe('pauta-capa-site.zip');
  const files = unzipSync(await readFile(await download.path()));
  const html = strFromU8(files['index.html']);
  expect(html).toContain('Nosso &lt;estúdio&gt; &amp; design');
  expect(html).toContain('srcset="capa-640.webp 640w, capa-960.webp 960w, capa-1600.webp 1600w"');
  for (const width of [640,960,1600]) {
    const bytes = files['capa-' + width + '.webp'];
    expect(strFromU8(bytes.slice(8, 12))).toBe('WEBP');
    expect(await page.evaluate(async data => {
      const image = await createImageBitmap(new Blob([Uint8Array.from(data)], {type:'image/webp'}));
      const size = [image.width,image.height]; image.close(); return size;
    }, Array.from(bytes))).toEqual([width,width * 9 / 16]);
  }
});
