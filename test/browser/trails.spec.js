import { expect, test } from '@playwright/test';

test('as trilhas abrem editores separados e o prompt informa onde a IA pode ler o guia', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('./');
  const tracks = page.getByRole('region', { name: 'Trilhas de publicação' });
  await expect(tracks.getByRole('link')).toHaveCount(4);
  await expect(page.getByRole('heading', { name: 'Editar imagem' })).toHaveCount(0);
  await expect(tracks.locator('.trails-animated-grid')).toBeVisible();
  await tracks.getByRole('button', { name: 'Pausar animações' }).click();
  await expect(tracks.locator('.trails-animated-grid')).toHaveCount(0);
  await expect(page.locator('.trails-opening')).toHaveAttribute('data-moving', 'false');
  await page.getByRole('button', { name: 'Copiar prompt', exact: true }).click();
  const prompt = await page.evaluate(() => navigator.clipboard.readText());
  expect(prompt).toContain('https://pauta.walisson.dev/llms.txt');
  expect(prompt).toContain('fonte primária');
  const guide = await page.request.get('./llms.txt');
  expect(guide.ok()).toBeTruthy();
  expect(guide.headers()['content-type']).toMatch(/^text\/plain/);
  expect(await guide.text()).toContain('prepare_image_brief');
  await tracks.getByRole('link', { name: 'Carrossel', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Editar carrossel' })).toBeVisible();
  await expect(page).toHaveURL(/formato=carrossel/);
  await page.getByRole('link', { name: 'Todas as trilhas' }).click();
  await expect(tracks).toBeVisible();
  await expect(tracks.getByRole('button', { name: 'Ativar animações' })).toBeVisible();
  await tracks.getByRole('link', { name: 'Ideias', exact: true }).click();
  await expect(page.getByRole('dialog', { name: 'Ideias e prompts' })).toBeVisible();
});
