const { test, expect } = require('@playwright/test');
const { entrar } = require('./ajudas');

// Telas com lista própria: ao abrir a aba, o cursor já cai na caixa de busca.
const TELAS = [
  ['renovacao', '#busca-renovacao'],
  ['confeccionar', '#busca-confeccionar'],
  ['prontos', '#busca-prontos'],
  ['entregues', '#busca-entregues'],
  ['declaracao', '#busca-declaracao'],
  ['alunos', '#busca-alunos'],
  ['funcionarios', '#busca-funcionarios'],
  ['turmas', '#busca-turmas'],
  ['matricula', '#busca-matricula'],
  ['transferencia', '#busca-transferencia'],
  ['ficha', '#busca-ficha'],
  ['alocacoes', '#busca-alocacoes'],
];

test('abrir cada tela de lista já com o cursor na caixa de busca', async ({ page }) => {
  await entrar(page);

  for (const [painel, busca] of TELAS) {
    await page.click(`.aba[data-painel="${painel}"]`);
    await expect(page.locator(`#painel-${painel}`)).toBeVisible();
    await expect(page.locator(busca)).toBeFocused();
  }

  // O foco é refeito ao reabrir a mesma tela (volta de modal / clique na aba).
  await page.click('.aba[data-painel="alunos"]');
  await expect(page.locator('#busca-alunos')).toBeFocused();

  // Telas sem busca não ganham foco automático (o cursor fica no próprio
  // botão da aba que foi clicado).
  await page.click('.aba[data-painel="inicio"]');
  await expect(page.locator('#painel-inicio')).toBeVisible();
  const focado = await page.evaluate(() => (document.activeElement && document.activeElement.id) || '');
  expect(focado.startsWith('busca-')).toBeFalsy();
});
