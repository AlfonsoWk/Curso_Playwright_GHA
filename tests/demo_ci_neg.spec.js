import { test, expect } from '@playwright/test';

test('Fallo intencional para validar alerta en CI', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // Esperamos un texto inexistente para forzar el fallo
  await expect(page.getByText('Panel Inexistente QA')).toBeVisible();
});