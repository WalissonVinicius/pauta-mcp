import { test, expect } from '@playwright/test';

const launch = page => page.getByRole('button', { name: 'Montar meu roteiro' }).click();
const dialog = page => page.getByRole('dialog', { name: 'Monte seu roteiro' });
const answer = page => dialog(page).getByRole('textbox');

test('a oficina preserva as anotações por roteiro e copia os fatos revisados para a IA', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('./');
  await page.locator('[data-format="texto"]').click();
  await page.locator('#post-text').fill('Meu rascunho independente.');
  await launch(page);
  await expect(answer(page)).toHaveAccessibleName('O que você queria resolver e para quem?');
  await answer(page).fill('Minha equipe perdia a ordem dos pedidos.');
  await dialog(page).getByRole('button', { name: 'Próxima pergunta' }).click();
  await answer(page).fill('Testei uma lista compartilhada.');
  await dialog(page).getByRole('button', { name: 'Voltar', exact: true }).click();
  await expect(answer(page)).toHaveValue('Minha equipe perdia a ordem dos pedidos.');
  await answer(page).fill('A equipe de plantão perdia a ordem dos pedidos.');
  await page.keyboard.press('Escape');
  await expect(page.locator('#workshop-open')).toBeFocused();
  await page.locator('[data-kind="aprendizado"]').click();
  await launch(page);
  await expect(answer(page)).toHaveAccessibleName('O que você acreditava antes?');
  await expect(answer(page)).toHaveValue('');
  await answer(page).fill('Uma anotação só para aprendizado.');
  await page.keyboard.press('Escape');
  await page.reload();
  await page.locator('[data-kind="projeto"]').click();
  await launch(page);
  await expect(answer(page)).toHaveValue('A equipe de plantão perdia a ordem dos pedidos.');
  await dialog(page).getByRole('button', { name: 'Próxima pergunta' }).click();
  await expect(answer(page)).toHaveValue('Testei uma lista compartilhada.');
  await dialog(page).getByRole('button', { name: 'Próxima pergunta' }).click();
  await answer(page).fill('No segundo dia, a equipe usou a mesma lista. 📝');
  await dialog(page).getByRole('button', { name: 'Copiar roteiro para minha IA' }).click();
  await expect(dialog(page)).toHaveCount(0);
  const prompt = await page.evaluate(() => navigator.clipboard.readText());
  expect(prompt).toContain('A equipe de plantão perdia a ordem dos pedidos.');
  expect(prompt).toContain('Testei uma lista compartilhada.');
  expect(prompt).toContain('No segundo dia, a equipe usou a mesma lista. 📝');
  expect(prompt).not.toContain('só para aprendizado');
  await expect(page.locator('#post-text')).toHaveValue('Meu rascunho independente.');
  await launch(page);
  await expect(answer(page)).toHaveAccessibleName('O que mudou e como você percebeu?');
  await dialog(page).getByRole('button', { name: 'Limpar respostas' }).click();
  await dialog(page).getByRole('button', { name: 'Manter', exact: true }).click();
  await expect(answer(page)).toHaveValue(/No segundo dia/);
  await dialog(page).getByRole('button', { name: 'Limpar respostas' }).click();
  await dialog(page).getByRole('button', { name: 'Apagar respostas' }).click();
  await expect(answer(page)).toHaveValue('');
  await page.keyboard.press('Escape');
  await page.locator('[data-kind="aprendizado"]').click();
  await launch(page);
  await expect(answer(page)).toHaveValue('Uma anotação só para aprendizado.');
});

test('a pessoa pode pular perguntas e copiar manualmente quando o navegador bloqueia a área de transferência', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', {
    configurable: true, value: { writeText: async () => { throw new Error('Clipboard unavailable'); } }
  }));
  await page.goto('./');
  await page.locator('[data-format="texto"]').click();
  await launch(page);
  await dialog(page).getByRole('button', { name: /^Etapa 3/ }).click();
  const copy = dialog(page).getByRole('button', { name: 'Copiar roteiro para minha IA' });
  await expect(copy).toBeDisabled();
  await answer(page).fill('Aprendemos a organizar os pedidos juntos.');
  await copy.click();
  const manual = page.getByRole('dialog', { name: 'Copiar manualmente' });
  await expect(manual).toBeVisible();
  await expect(manual.getByRole('textbox')).toHaveValue(/Aprendemos a organizar os pedidos juntos/);
  await expect(dialog(page)).toHaveCount(0);
});
