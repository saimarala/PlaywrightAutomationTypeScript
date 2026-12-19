// register.spec.ts
import { test, expect } from '@playwright/test';
import { RegisterPage } from './RegisterPage';

test('Verify registration flow end-to-end', async ({ page }) => {
  const registerPage = new RegisterPage(page);
  await page.goto('/register');

  // Fill text fields dynamically and cleanly
  await registerPage.getInputField('Full Name').fill('John Doe');
  await registerPage.getInputField('Email Address').fill('john.doe@example.com');
  await registerPage.getInputField('Password').fill('SuperSecret123!');

  // Handle checkboxes dynamically
  await registerPage.getCheckbox('I accept terms').check();
  await registerPage.getCheckbox('Subscribe to newsletter').uncheck();

  // Validate and submit using the action button
  await expect(registerPage.getActionButton('primary')).toBeEnabled();
  await registerPage.getActionButton('primary').click();
});

