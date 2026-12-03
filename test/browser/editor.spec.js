import { test, expect } from '@playwright/test';

function reviewLink(text) {
  return './#p=' + Buffer.from(JSON.stringify({ text })).toString('base64url');
}

test('o roteiro funciona em um chat comum e pode ser copiado', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('./');
  await page.locator('[data-kind="aprendizado"]').click();
  await page.locator('#copy-instructions').click();
  const instructions = await page.evaluate(() => navigator.clipboard.readText());
  expect(instructions.length).toBeGreaterThan(100);
  expect(instructions.toLowerCase()).toContain('aprend');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('o texto exato vem do agente, pode ser revisado e fica guardado neste navegador', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const text = 'O que aprendi testando um projeto 🧪\n\nVale ouvir quem vai usá-lo.';
  await page.goto(reviewLink(text));
  await expect(page.locator('#post-text')).toHaveValue(text);
  await expect(page.locator('#preview-text')).toHaveText(text);
  const revised = text + '\nMinha primeira tentativa precisou de ajustes.';
  await page.locator('#post-text').fill(revised);
  await page.reload();
  await expect(page.locator('#post-text')).toHaveValue(revised);
  await page.locator('#copy').click();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied.replaceAll('\r\n', '\n')).toBe(revised);
  await expect(page.locator('#linkedin-open')).toHaveAttribute('href', /^https:\/\/www\.linkedin\.com\//);
  await page.locator('#discard').click();
  await page.locator('#confirm-discard').click();
  await page.reload();
  await expect(page.locator('#post-text')).toHaveValue('');
});

test('um link inválido preserva o texto existente e um novo rascunho pede confirmação', async ({ page }) => {
  await page.goto('./');
  await page.locator('#post-text').fill('Minha versão original.');
  await page.goto('./#p=!!');
  await expect(page.locator('#message')).toContainText('inválido');
  await expect(page.locator('#post-text')).toHaveValue('Minha versão original.');
  await page.goto(reviewLink('Outra versão.'));
  await page.locator('#confirm-import').click();
  await expect(page.locator('#post-text')).toHaveValue('Outra versão.');
});

test('o limite de caracteres conta emojis e o texto permanece editável', async ({ page }) => {
  await page.goto('./');
  await page.locator('#post-text').fill('🪴'.repeat(3000));
  await expect(page.locator('#copy')).toBeEnabled();
  await page.locator('#post-text').fill('🪴'.repeat(3001));
  await expect(page.locator('#text-error')).toBeVisible();
  await expect(page.locator('#copy')).toBeDisabled();
});
