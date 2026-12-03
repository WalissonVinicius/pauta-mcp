import { expect, test } from '@playwright/test';

test('os formatos abrem editores separados e a cópia do prompt mantém as cores do site', async ({ page, context, isMobile }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('./');
  const tracks = page.getByRole('region', { name: 'O que você quer criar?' });
  await expect(tracks.getByRole('link')).toHaveCount(3);
  await expect(page.getByRole('heading', { name: 'Editar imagem' })).toHaveCount(0);
  await expect(page.locator('.trails-animated-grid')).toBeVisible();
  await tracks.getByRole('button', { name: 'Pausar animações' }).click();
  await expect(page.locator('.trails-animated-grid')).toHaveCount(0);
  await expect(page.locator('.trails-opening')).toHaveAttribute('data-moving', 'false');
  const copy = page.locator('#copy-agent-prompt');
  if (!isMobile) {
    await copy.hover();
    await expect(copy).toHaveCSS('background-color', 'rgb(59, 43, 35)');
  }
  await copy.click();
  await expect(copy).toHaveText('Copiado');
  if (!isMobile) await expect(copy).toHaveCSS('background-color', 'rgb(59, 43, 35)');
  const prompt = await page.evaluate(() => navigator.clipboard.readText());
  expect(prompt).toContain('https://pauta.walisson.dev/llms.txt');
  expect(prompt).toContain('fonte primária');
  const guide = await page.request.get('./llms.txt');
  expect(guide.ok()).toBeTruthy();
  expect(guide.headers()['content-type']).toMatch(/^text\/plain/);
  expect(await guide.text()).toContain('prepare_image_brief');
  await tracks.getByRole('link', { name: 'Criar um carrossel' }).click();
  await expect(page.getByRole('heading', { name: 'Editar carrossel' })).toBeVisible();
  await expect(page).toHaveURL(/formato=carrossel/);
  await page.getByRole('link', { name: 'Voltar aos formatos' }).click();
  await expect(tracks).toBeVisible();
  await expect(tracks.getByRole('button', { name: 'Ativar animações' })).toBeVisible();
  await page.getByRole('button', { name: 'Encontrar uma ideia' }).click();
  await expect(page.getByRole('dialog', { name: 'Ideias e prompts' })).toBeVisible();
});
