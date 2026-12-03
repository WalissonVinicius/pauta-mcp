import { expect, test } from '@playwright/test';

test('os formatos abrem editores separados e a cópia do prompt mantém as cores do site', async ({ page, context, isMobile }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('./');
  const tracks = page.getByRole('region', { name: 'Escolha como começar' });
  await expect(tracks.getByRole('link')).toHaveCount(3);
  await expect(page.getByRole('heading', { name: 'Editar imagem' })).toHaveCount(0);
  await expect(page.locator('.home-beams svg')).toBeVisible();
  await tracks.getByRole('button', { name: 'Pausar animações' }).click();
  await expect(page.locator('.home-beams')).toHaveCount(0);
  await page.getByRole('link', { name: 'Usar na minha IA' }).click();
  const copy = page.locator('#copy-agent-prompt');
  if (!isMobile) {
    await copy.hover();
    await expect(copy).toHaveCSS('background-color', 'rgb(210, 250, 156)');
  }
  await copy.click();
  await expect(copy).toHaveText('Copiado');
  if (!isMobile) await expect(copy).toHaveCSS('background-color', 'rgb(210, 250, 156)');
  const prompt = await page.evaluate(() => navigator.clipboard.readText());
  expect(prompt).toContain('https://pauta.walisson.dev/llms.txt');
  expect(prompt).toContain('fonte primária');
  const guide = await page.request.get('./llms.txt');
  expect(guide.ok()).toBeTruthy();
  expect(guide.headers()['content-type']).toMatch(/^text\/plain/);
  expect(await guide.text()).toContain('prepare_image_brief');
  await tracks.getByRole('radio', { name: 'Criar no site' }).click();
  await tracks.getByRole('link', { name: 'Criar um carrossel' }).click();
  await expect(page.getByRole('heading', { name: 'Editar carrossel' })).toBeVisible();
  await expect(page).toHaveURL(/formato=carrossel/);
  await page.getByRole('link', { name: 'Voltar aos formatos' }).click();
  await expect(tracks).toBeVisible();
  await expect(tracks.getByRole('button', { name: 'Ativar animações' })).toBeVisible();
  await page.getByRole('link', { name: 'Como publicar' }).click();
  await expect(page.getByRole('link', { name: 'Abrir LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/feed/');
  await page.getByText('Como conectar pela API do LinkedIn').click();
  await expect(page.getByRole('link', { name: 'Crie um app no LinkedIn Developers' })).toBeVisible();
  await expect(page.locator('.home-api code')).toHaveText('w_member_social');
  const privacy = await page.request.get('./privacidade.html');
  expect(privacy.ok()).toBeTruthy();
});
