import { test,expect,Page } from '@playwright/test';

test('test', async ({ page }) => {
       


  // Block Google AdSense / Vignette ad scripts before navigating
  await page.route('**/*', (route) => {
    const url = route.request().url();
    if (
      url.includes('googlesyndication.com') ||
      url.includes('doubleclick.net') ||
      url.includes('googleads.')
    ) {
      return route.abort();
    }
    return route.continue();
  });

  await page.goto('https://letcode.in/table');

  // Proceed directly with your table actions
  await expect(page.locator('#shopping')).toBeVisible();



});

