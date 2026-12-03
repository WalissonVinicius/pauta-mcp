import { expect, test } from '@playwright/test';

test('a demonstração leva da ideia ao editor e explica a publicação manual', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('./');
  const preview = page.locator('.home-showcase');
  await expect(preview.getByRole('radio', { name: 'Ideia' })).toBeChecked();
  await expect(preview.getByText(/Acabei de montar meu primeiro portfólio/)).toBeVisible();
  await preview.getByRole('button', { name: 'Copiar roteiro' }).click();
  await expect(preview.getByRole('button', { name: 'Copiado' })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('Eu mesmo vou publicar.');
  const notice = page.locator('#message');
  await expect(notice).toContainText('Prompt copiado');
  await notice.getByRole('button', { name: 'Dispensar aviso' }).click();
  await expect(notice).toBeEmpty();
  await preview.getByRole('radio', { name: 'Publicação' }).click();
  await expect(preview.getByText('Anexe o PDF como Documento.')).toBeVisible();
  await preview.getByRole('link', { name: 'Ver instruções' }).click();
  await expect(page).toHaveURL(/#publicar$/);
  await page.locator('#duvidas summary').first().click();
  await expect(page.getByText(/você faz a publicação/)).toBeVisible();
  await preview.getByRole('radio', { name: 'Rascunho' }).click();
  await expect(preview.getByRole('img', { name: /Câmera analógica/ })).toBeVisible();
  await preview.getByRole('radio', { name: 'Texto' }).click();
  await expect(preview.getByRole('heading', { name: 'Meu primeiro portfólio' })).toBeVisible();
  await preview.getByRole('radio', { name: 'Carrossel' }).click();
  await expect(preview.getByRole('figure').getByText('Meu primeiro portfólio')).toBeVisible();
  await preview.getByRole('link', { name: 'Abrir editor' }).click();
  await expect(page.getByRole('heading', { name: 'Editar carrossel' })).toBeVisible();
  await expect(page).toHaveURL(/formato=carrossel/);
});

test('os formatos abrem editores separados e a cópia do prompt mantém as cores do site', async ({ page, context, isMobile }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('./');
  const tracks = page.getByRole('region', { name: 'Escolha como começar' });
  await expect(tracks.getByRole('link')).toHaveCount(3);
  await expect(page.getByRole('heading', { name: 'Editar imagem' })).toHaveCount(0);
  await expect(page.locator('.home-beams svg')).toBeVisible();
  await page.getByRole('button', { name: 'Pausar animações' }).click();
  await expect(page.locator('.home-beams')).toHaveCount(0);
  await page.getByRole('link', { name: 'Usar na minha IA' }).click();
  await expect(tracks).toBeFocused();
  const copy = page.locator('#copy-agent-prompt');
  if (!isMobile) {
    await copy.hover();
    await expect(copy).toHaveCSS('background-color', 'rgb(255, 184, 158)');
  }
  await copy.click();
  await expect(copy).toHaveText('Copiado');
  if (!isMobile) await expect(copy).toHaveCSS('background-color', 'rgb(255, 184, 158)');
  const prompt = await page.evaluate(() => navigator.clipboard.readText());
  expect(prompt).toContain('https://pauta.walisson.dev/llms.txt');
  expect(prompt).toContain('fonte primária');
  expect(prompt).toContain('Eu mesmo vou publicar.');
  expect(prompt).toContain('colar ou anexar');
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
  await expect(page.getByRole('button', { name: 'Ativar animações' })).toBeVisible();
  await page.getByRole('link', { name: 'Como publicar' }).click();
  await expect(page.getByRole('link', { name: 'Abrir LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/feed/');
  await expect(page.locator('#publicar')).toContainText('Documento');
  await expect(page.locator('#publicar').getByRole('link')).toHaveCount(1);
  const privacy = await page.request.get('./privacidade.html');
  expect(privacy.ok()).toBeTruthy();
});

test('o menu de editores leva ao formato e fecha com Escape', async ({ page }) => {
  await page.goto('./');
  const nav = page.getByRole('navigation', { name: 'Navegação principal' });
  const menu = nav.getByRole('button', { name: 'Editores' });
  await menu.click();
  await expect(nav.getByRole('link', { name: 'Imagem' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(nav.getByRole('link', { name: 'Imagem' })).toHaveCount(0);
  await expect(menu).toBeFocused();
  await menu.click();
  await nav.getByRole('link', { name: 'Imagem' }).click();
  await expect(page.getByRole('heading', { name: 'Editar imagem' })).toBeVisible();
  await expect(page).toHaveURL(/formato=imagem/);
});
