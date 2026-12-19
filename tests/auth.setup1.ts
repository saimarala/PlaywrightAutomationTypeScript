import { test as setup, expect } from '@playwright/test';

const adminFile = '.auth/admin.json';
const customerFile = '.auth/customer.json';

setup('authenticate as admin via API', async ({ request }) => {
  const response = await request.post('https://your-app.com', {
    data: {
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
    },
  });
  expect(response.ok()).toBeTruthy();

  // Save cookies/storage directly from the API request context
  await request.storageState({ path: adminFile });
});

setup('authenticate as customer via API', async ({ request }) => {
  const response = await request.post('https://your-app.com', {
    data: {
      email: process.env.CUSTOMER_EMAIL,
      password: process.env.CUSTOMER_PASSWORD,
    },
  });
  expect(response.ok()).toBeTruthy();

  await request.storageState({ path: customerFile });
});
