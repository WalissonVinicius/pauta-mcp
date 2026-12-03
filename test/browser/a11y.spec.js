import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('os controles de escrita e os diálogos atendem às verificações de acessibilidade', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  async function check(screen) {
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    const issues = violations.map(issue => [issue.id, issue.nodes.map(node => node.target)]);
    expect(issues, screen).toEqual([]);
  }
  await check('Trilhas');
  await page.getByRole('link', { name: 'Usar na minha IA' }).click();
  await expect(page.getByRole('button', { name: 'Copiar pedido de ideias' })).toBeVisible();
  await check('Ideias para o primeiro post');
  await page.getByRole('button', { name: 'Modelos de post' }).click();
  await check('Biblioteca de modelos');
  await page.getByRole('radio', { name: 'Criar no site' }).click();
  await page.locator('[data-format="imagem"]').click();
  await expect(page.getByRole('heading', { name: 'Editar imagem' })).toBeVisible();
  await check('Estúdio de imagens');
  await page.locator('[data-format="carrossel"]').click();
  await check('Estúdio de carrosséis');
  await page.locator('[data-format="texto"]').click();
  await expect(page.locator('#workshop-open')).toBeVisible();
  await check('Oficina e editor');
  await page.keyboard.press('Tab');
  await page.getByRole('link', { name: 'Ir ao editor' }).press('Enter');
  await expect(page.locator('#editor')).toBeFocused();
  await page.keyboard.press('Tab');
  const editor = page.getByRole('textbox', { name: 'Mesa de edição' });
  await expect(editor).toBeFocused();
  await expect(editor).toHaveCSS('outline-style', 'solid');
  await page.locator('#workshop-open').click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await check('Oficina por etapas');
  await page.keyboard.press('Escape');
  await page.locator('#post-text').fill('Uma observação para revisar.');
  await page.locator('#revision-toggle').click();
  await page.locator('[data-view="mobile"]').click();
  await check('Pedido de revisão e prévia de celular');
  await page.locator('#agent-open').click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await check('Guia do agente');
});
