import { test, expect } from '@playwright/test';

test('a revisão exige rascunho e só copia texto e pedido quando a pessoa confirmar', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('./');
  await page.locator('[data-format="texto"]').click();
  await page.locator('#revision-toggle').click();
  const copy = page.locator('#copy-revision');
  await expect(copy).toBeDisabled();
  await page.locator('#post-text').fill('   ');
  await expect(copy).toBeDisabled();
  const draft = 'Testei a planilha com duas pessoas. 🪴\n\nUma delas sugeriu outra ordem.';
  await page.locator('#post-text').fill(draft);
  await page.evaluate(() => navigator.clipboard.writeText('Conteúdo anterior'));
  const natural = page.getByRole('radio', { name: 'Soar mais natural' });
  await natural.click();
  await expect(natural).toBeChecked();
  await expect(copy).toBeEnabled();
  await expect(page.locator('#revision-copy-info')).toContainText('área de transferência');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('Conteúdo anterior');
  await copy.click();
  const actual = await page.evaluate(() => navigator.clipboard.readText());
  expect(actual.replaceAll('\r\n', '\n')).toBe([
    'Revise o tom do meu post para o LinkedIn. Preserve minhas expressões, simplifique o que soar ensaiado e mantenha o nível de formalidade do original. Evite slogans e entregue uma versão que eu poderia dizer em voz alta.',
    'Use apenas os fatos que forneci. Se faltar informação, sinalize a dúvida em vez de inventar detalhes.',
    'Meu rascunho começa na linha abaixo.',
    draft,
  ].join('\n\n'));
  await natural.focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('radio', { name: 'Checar fatos' })).toBeChecked();
  await copy.click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('precisam de fonte');
  await expect(page.locator('#post-text')).toHaveValue(draft);
});

test('é possível pedir uma versão mais curta quando o rascunho já excede o limite', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', {
    configurable: true, value: { writeText: async () => { throw new Error('Uso da área de transferência bloqueado'); } },
  }));
  await page.goto('./');
  await page.locator('[data-format="texto"]').click();
  const draft = 'Uma ideia. '.repeat(301);
  await page.locator('#post-text').fill(draft);
  await expect(page.locator('#copy')).toBeDisabled();
  await page.locator('#revision-toggle').click();
  await expect(page.getByRole('radio', { name: 'Encurtar' })).toBeChecked();
  await page.locator('#copy-revision').click();
  await expect(page.getByRole('dialog', { name: 'Copiar manualmente' })).toBeVisible();
  const value = await page.locator('#manual-copy-text').inputValue();
  expect(value).toMatch(/^Encurte meu post/);
  expect(value.endsWith('\n\n' + draft)).toBe(true);
  await page.keyboard.press('Escape');
  await expect(page.locator('#copy-revision')).toBeFocused();
});
