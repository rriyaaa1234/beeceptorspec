import { test, expect } from '@playwright/test';

test('Beeceptor HTTP Callout Assignment', async ({ page }) => {
  await page.goto('https://app.beeceptor.com/login');

  await page.getByRole('button', { name: 'Sign in with OTP' }).click();
  await page.getByRole('textbox', { name: 'Email address' }).fill('YOUR_EMAIL');
  await page.getByRole('button', { name: 'Send OTP' }).click();

  await page.pause();

  await page.getByRole('textbox', { name: 'payments-api' }).fill('riya-playwright-2025');

  await page.getByRole('button', { name: /Create Mock Server/i }).click();

  await page.locator('a').filter({ hasText: 'Routing' }).click();

  await page.getByRole('button', { name: /Mock Rules/i }).click();

  await page.pause();
});