// codegen/parcours-1-connexion-refusee.ts
// Brouillon BRUT enregistré avec : npx playwright codegen --output ... https://www.saucedemo.com/
// (parcours 1, cas négatif). Conservé tel quel pour montrer la transformation vers
// Page Object + Cucumber. Seule retouche : le mot de passe en clair a été remplacé
// par la variable SAUCE_PASSWORD (règle de l'équipe : aucun mot de passe dans le dépôt).
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('locked_out_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill(process.env.SAUCE_PASSWORD ?? '');
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Sorry, this user has been locked out.');
  await page.locator('body').press('ControlOrMeta+r');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('mauvais_mdp');
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Username and password do not match any user in this service');
  await page.locator('body').press('ControlOrMeta+r');
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Username is required');
});
