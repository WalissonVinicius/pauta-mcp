import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { PDFDocument } from 'pdf-lib';

const enter = async (page, format) => { await page.goto('./'); await page.locator('[data-format="' + format + '"]').click(); };
const studio = page => page.locator('.visual-studio');
const saved = page => expect(studio(page).getByRole('status')).toContainText('Salvo neste navegador');

test('a pessoa escolhe uma foto, leva o briefing à IA e baixa a composição horizontal em PNG', async ({ page, context, isMobile }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await enter(page, 'imagem');
  const editor = studio(page);
  if (isMobile) {
    await editor.getByRole('link', { name: 'Editar', exact: true }).click();
    await expect(page.locator('#ajustes-da-arte')).toBeFocused();
  }
  const title = editor.getByLabel('Título na arte');
  await title.fill('Meu primeiro ensaio');
  await editor.getByLabel('Formato da imagem').selectOption('site');
  const input = editor.getByLabel('Enviar imagem do dispositivo');
  await input.setInputFiles({ name: 'inválido.png', mimeType: 'image/png', buffer: Buffer.from('arquivo inválido') });
  await expect(editor.getByRole('status')).toContainText('PNG, JPG ou WebP');
  await input.setInputFiles({ name: 'ensaio.webp', mimeType: 'image/webp', buffer: await readFile('ui/assets/studio-print.webp') });
  await expect(editor.getByText('ensaio.webp')).toBeVisible();
  await editor.getByText('Texto alternativo', { exact: true }).click();
  await editor.getByLabel('Descrição para quem não vê a imagem').fill('Mão sobre uma tela de serigrafia.');
  await editor.getByText('Pedir uma imagem à minha IA').click();
  await editor.getByLabel('Assunto da imagem').fill('Oficina de serigrafia');
  await editor.getByLabel('Direção visual').fill('Use luz de janela e mostre a tinta.');
  await editor.getByRole('button', { name: 'Copiar pedido de imagem' }).click();
  const brief = await page.evaluate(() => navigator.clipboard.readText());
  expect(brief).toContain('16:9');
  expect(brief).toContain('Oficina de serigrafia');
  expect(brief).toContain('luz de janela');
  await saved(page);
  await page.reload();
  await expect(title).toHaveValue('Meu primeiro ensaio');
  await expect(editor.getByText('ensaio.webp')).toBeVisible();
  await editor.getByText('Texto alternativo', { exact: true }).click();
  await expect(editor.getByLabel('Descrição para quem não vê a imagem')).toHaveValue('Mão sobre uma tela de serigrafia.');
  await page.locator('[data-format="carrossel"]').click();
  await expect(title).not.toHaveValue('Meu primeiro ensaio');
  await page.locator('[data-format="imagem"]').click();
  await expect(title).toHaveValue('Meu primeiro ensaio');
  const nextDownload = page.waitForEvent('download');
  await editor.getByRole('button', { name: 'Baixar imagem', exact: true }).click();
  const file = await nextDownload;
  expect(file.suggestedFilename()).toBe('pauta-imagem.png');
  const bytes = await readFile(await file.path());
  expect(bytes.subarray(1, 4).toString()).toBe('PNG');
  expect([bytes.readUInt32BE(16), bytes.readUInt32BE(20)]).toEqual([1600, 900]);
});

test('o carrossel conserva a ordem das páginas editadas e exporta todas no PDF', async ({ page }) => {
  await enter(page, 'carrossel');
  const editor = studio(page);
  const title = editor.getByLabel('Título na arte');
  await title.fill('Capa do ensaio');
  await editor.getByRole('button', { name: 'Adicionar página' }).click();
  await expect(title).toHaveValue('');
  await title.fill('Uma nova página');
  await expect(editor.getByText('Página 2 de 4')).toBeVisible();
  await editor.getByRole('button', { name: 'Mover página para depois' }).click();
  await expect(editor.getByText('Página 3 de 4')).toBeVisible();
  await expect(title).toHaveValue('Uma nova página');
  await editor.getByRole('button', { name: 'Página anterior' }).click();
  await expect(title).toHaveValue('Linhas e espaço');
  await editor.getByRole('button', { name: 'Remover página', exact: true }).click();
  await editor.getByRole('button', { name: 'Manter', exact: true }).click();
  await expect(editor.getByText('Página 2 de 4')).toBeVisible();
  await editor.getByRole('button', { name: 'Remover página', exact: true }).click();
  await editor.getByRole('button', { name: 'Confirmar remoção' }).click();
  await expect(editor.getByText('Página 1 de 3')).toBeVisible();
  await saved(page);
  const nextDownload = page.waitForEvent('download');
  await editor.getByRole('button', { name: 'Baixar carrossel', exact: true }).click();
  const file = await nextDownload;
  expect(file.suggestedFilename()).toBe('pauta-carrossel.pdf');
  const doc = await PDFDocument.load(await readFile(await file.path()));
  expect(doc.getPageCount()).toBe(3);
  expect(doc.getPage(0).getSize()).toEqual({ width: 432, height: 540 });
  expect(doc.getSubject()).toContain('1. Capa do ensaio\n2. Uma nova página\n3. Da lente ao papel');
  await page.reload();
  await page.locator('[data-format="carrossel"]').click();
  await expect(title).toHaveValue('Capa do ensaio');
  await editor.getByRole('button', { name: 'Ir para a página 2, Uma nova página' }).click();
  await expect(title).toHaveValue('Uma nova página');
});

test('alterações de duas abas em campos diferentes chegam à mesma arte', async ({ page, context }) => {
  await enter(page, 'imagem');
  const other = await context.newPage();
  await enter(other, 'imagem');
  await expect(studio(other).getByLabel('Título na arte')).toBeEnabled();
  await studio(page).getByLabel('Título na arte').fill('Edição em duas abas');
  await saved(page);
  await studio(other).getByLabel('Texto de apoio').fill('Um detalhe escrito na segunda aba.');
  await saved(other);
  await page.reload();
  await expect(studio(page).getByLabel('Título na arte')).toHaveValue('Edição em duas abas');
  await expect(studio(page).getByLabel('Texto de apoio')).toHaveValue('Um detalhe escrito na segunda aba.');
});

test('a arte continua exportável quando o navegador bloqueia o armazenamento', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, 'indexedDB', {
    configurable: true, value: { open() { throw new Error('Storage unavailable'); } },
  }));
  await enter(page, 'imagem');
  const editor = studio(page);
  await expect(editor.getByRole('alert')).toContainText('O navegador não salvou');
  await editor.getByLabel('Título na arte').fill('Conservar a versão aberta');
  await editor.getByRole('button', { name: 'Tentar salvar' }).click();
  await expect(editor.getByLabel('Título na arte')).toHaveValue('Conservar a versão aberta');
  const nextDownload = page.waitForEvent('download');
  await editor.getByRole('button', { name: 'Baixar imagem', exact: true }).click();
  const file = await nextDownload;
  const bytes = await readFile(await file.path());
  expect([bytes.readUInt32BE(16), bytes.readUInt32BE(20)]).toEqual([1080, 1350]);
});
