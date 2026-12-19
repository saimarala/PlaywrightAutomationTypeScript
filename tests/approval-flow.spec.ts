import { test, expect } from './roleFixtures';

test('customer submits request and admin approves it', async ({ customerPage, adminPage }) => {
  // 1. Customer submits
  await customerPage.goto('https://your-app.com');
  await customerPage.getByRole('button', { name: 'New Request' }).click();

  // 2. Admin approves immediately in a separate session
  await adminPage.goto('https://your-app.com');
  await expect(adminPage.getByText('Pending Request')).toBeVisible();
  await adminPage.getByRole('button', { name: 'Approve' }).click();
});
