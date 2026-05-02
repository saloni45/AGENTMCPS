import { test, expect } from '@playwright/test';

test('Add iPhone X to cart and checkout', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  // Sign in
  await page.fill('input[name="username"]', 'rahulshettyacademy');
  await page.fill('input[name="password"]', 'Learning@830$3mK2');
  await page.check('input[type="checkbox"]');
  await page.click('input[type="submit"]');

  // Select iPhone X and add to cart
  await page.locator('button:has-text("Add")').first().click();

  // Checkout
  await page.click('text=Checkout ( 1 )');

  // Confirm product added to cart
  await expect(page.locator('h4:has-text("iphone X")')).toBeVisible();
});