import { test as setup, expect } from '@playwright/test';

const adminFile = '.auth/admin.json';
const customerFile = '.auth/customer.json';

setup('authenticate as admin', async ({ page }) => {
  await page.goto('https://your-app.com');
  await page.getByLabel('Email').fill('admin@example.com');
  await page.getByLabel('Password').fill('adminPassword123');
  await page.getByRole('button', { name: 'Sign in' }).click();

  // Wait until the page receives the cookies/tokens and redirects
  await expect(page.getByText('Admin Dashboard')).toBeVisible();

  // Save storage state
  await page.context().storageState({ path: adminFile });
});

setup('authenticate as customer', async ({ page }) => {
  await page.goto('https://your-app.com');
  await page.getByLabel('Email').fill('customer@example.com');
  await page.getByLabel('Password').fill('customerPassword123');
  await page.getByRole('button', { name: 'Sign in' }).click();

  await expect(page.getByText('My Orders')).toBeVisible();

  // Save storage state
  await page.context().storageState({ path: customerFile });
});
