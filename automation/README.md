# Playwright automation - Sauce Demo

A small Playwright suite for https://www.saucedemo.com, the Sauce Labs public demo shop. It is the automation part of this QA portfolio; the rest of the repo is manual test cases and bug reports.

## What it covers

- Login with a valid account.
- Login with a wrong password, checking the error banner.
- Adding one product to the cart and checking the cart badge.
- A full checkout to the "Thank you for your order!" page.
- A reproduction of BUG-002: pressing browser Back after a finished order reopens a live checkout overview page. That test asserts the current buggy behaviour, so it is a reproduction, not a passing expectation, and it will start failing once the bug is fixed.

## How to run

```bash
npm init -y
npm i -D @playwright/test
npx playwright install
npx playwright test
```

Run one test: `npx playwright test -g "wrong password"`. Add `--headed` to watch the browser.

## Notes

- The site is a public demo with test accounts published on its own login page (standard_user / secret_sauce), so nothing private is used here.
- Each test logs in on its own, so they are independent and run in parallel by default.
