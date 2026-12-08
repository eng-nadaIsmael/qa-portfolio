// Playwright tests for https://www.saucedemo.com, the Sauce Labs public demo shop.
// Demo accounts are printed on the login page. Plain JavaScript, no page objects.
const { test, expect } = require('@playwright/test');

const URL = 'https://www.saucedemo.com';
const USER = 'standard_user';
const PASS = 'secret_sauce';

// Log in through the form, the way a user does.
async function login(page, user = USER, pass = PASS) {
  await page.goto(URL);
  await page.fill('#user-name', user);
  await page.fill('#password', pass);
  await page.click('#login-button');
}

async function checkout(page) {
  await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
  await page.click('.shopping_cart_link');
  await page.click('#checkout');
  await page.fill('#first-name', 'Nada');
  await page.fill('#last-name', 'Ismael');
  await page.fill('#postal-code', '44621');
  await page.click('#continue');
}

test('login with a valid account opens the product list', async ({ page }) => {
  await login(page);
  await expect(page).toHaveURL(/inventory\.html$/);
  await expect(page.locator('.title')).toHaveText('Products');
});

test('login with a wrong password shows the error banner', async ({ page }) => {
  await login(page, USER, 'wrong_password');
  await expect(page.locator('[data-test="error"]')).toContainText(
    'Username and password do not match any user in this service'
  );
  await expect(page.locator('#login-button')).toBeVisible();
});

test('adding one product shows a cart badge of 1', async ({ page }) => {
  await login(page);
  await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  await page.click('.shopping_cart_link');
  await expect(page.locator('.cart_item')).toHaveCount(1);
  await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');
});

test('a full checkout reaches the confirmation page', async ({ page }) => {
  await login(page);
  await checkout(page);
  await expect(page).toHaveURL(/checkout-step-two\.html$/);
  await page.click('#finish');
  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
  await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
});

// BUG-002 reproduction. This test asserts the current buggy behaviour on purpose:
// it passes while the bug exists and will fail once the site is fixed.
// Report: bug-reports/BUG-002-back-button-resubmits-completed-order.md
test(
  'BUG-002 repro: browser Back after an order reopens a live overview page',
  { annotation: { type: 'bug', description: 'BUG-002' } },
  async ({ page }) => {
    await login(page);
    await checkout(page);
    await page.click('#finish');
    await expect(page.locator('.complete-header')).toBeVisible();

    await page.goBack();
    await expect(page).toHaveURL(/checkout-step-two\.html$/);
    await expect(page.locator('.summary_total_label')).toContainText('$0.00');
    await expect(page.locator('#finish')).toBeEnabled();

    await page.click('#finish');
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
  }
);
