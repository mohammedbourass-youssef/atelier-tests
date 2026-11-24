const { test, expect } = require('@playwright/test');

test('la connexion de démo affiche le tableau de bord', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('ada@example.test');
  await page.getByLabel('Mot de passe').fill('demo');
  await page.getByRole('button', { name: 'Se connecter' }).click();
  await expect(page.locator('#dashboard')).toBeVisible();
});
