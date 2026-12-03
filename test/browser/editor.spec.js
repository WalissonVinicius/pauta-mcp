import { test, expect } from '@playwright/test';

function reviewLink(text) {
  return './#p=' + Buffer.from(JSON.stringify({ text })).toString('base64url');
}

test('colar um rascunho preserva parágrafos e leva o foco para a escrita', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('./');
  await page.locator('[data-format="texto"]').click();
  const draft = 'Aprendi uma coisa no plantão.\n\nAnotar o pedido ajudou a equipe.';
  await page.evaluate(value => navigator.clipboard.writeText(value), draft);
  await page.locator('#paste-draft').click();
  await expect(page.locator('#post-text')).toHaveValue(draft);
  await expect(page.locator('#post-text')).toBeFocused();
  await expect(page.locator('#paste-draft')).toHaveCount(0);
});

test('a prévia de celular permite ler um rascunho longo e voltar ao computador', async ({ page }) => {
  const text = ('Uma linha sobre o projeto.\n\n').repeat(75) + 'Última linha.';
  await page.goto(reviewLink(text));
  await page.locator('[data-view="mobile"]').click();
  const screen = page.getByRole('region', { name: 'Texto da prévia de celular' });
  await expect(screen.locator('#preview-text')).toHaveText(text);
  expect(await screen.evaluate(element => element.scrollHeight > element.clientHeight)).toBe(true);
  await screen.focus();
  await page.keyboard.press('End');
  await expect.poll(() => screen.evaluate(element => element.scrollTop)).toBeGreaterThan(0);
  await page.locator('[data-view="desktop"]').click();
  await expect(screen).toHaveCount(0);
  await expect(page.locator('#post-text')).toHaveValue(text);
});

test('o roteiro funciona em um chat comum e pode ser copiado', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('./');
  await page.locator('[data-format="texto"]').click();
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
  await page.locator('[data-format="texto"]').click();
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
  await page.locator('[data-format="texto"]').click();
  await page.locator('#post-text').fill('🪴'.repeat(3000));
  await expect(page.locator('#copy')).toBeEnabled();
  await page.locator('#post-text').fill('🪴'.repeat(3001));
  await expect(page.locator('#text-error')).toBeVisible();
  await expect(page.locator('#copy')).toBeDisabled();
});

test('o roteiro usa as perguntas do agente e o guia devolve o foco ao fechar', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await page.locator('[data-format="texto"]').click();
  await page.locator('[data-kind="oportunidade"]').click();
  await expect(page.getByRole('heading', { name: 'Apresente uma oportunidade' })).toBeVisible();
  await expect(page.locator('.questions li')).toHaveCount(3);
  await expect(page.locator('.questions')).toContainText('Que trabalho procura ou oferece?');
  await page.locator('#agent-open').click();
  await expect(page.getByRole('dialog')).toHaveAccessibleName('Guia do agente');
  await page.getByText('Configuração para quem usa MCP', { exact: true }).click();
  await expect(page.locator('#mcp-address')).toBeVisible();
  await expect(page.locator('#mcp-address')).toHaveValue(/\/mcp$/);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.locator('#agent-open')).toBeFocused();
});

test('o editor funciona com movimento reduzido e oferece cópia manual quando necessário', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', {
    configurable: true, value: { writeText: async () => { throw new Error('Clipboard unavailable'); } }
  }));
  await page.goto('./');
  await page.locator('[data-format="texto"]').click();
  await expect(page.locator('#empty-preview')).toBeVisible();
  await expect(page.locator('.pauta-paper-surface canvas')).toHaveCount(0);
  const text = 'Um detalhe que aprendi enquanto escrevia.';
  await page.locator('#post-text').fill(text);
  await expect(page.locator('#empty-preview')).toHaveCount(0);
  await page.locator('#copy').click();
  await expect(page.getByRole('dialog')).toHaveAccessibleName('Copiar manualmente');
  await expect(page.locator('#manual-copy-text')).toHaveValue(text);
  await page.keyboard.press('Escape');
  await expect(page.locator('#copy')).toBeFocused();
});
