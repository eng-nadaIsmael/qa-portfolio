# BUG-002: Browser Back after a finished order opens a live overview page that places the order again

| Field | Value |
| --- | --- |
| Site | https://www.saucedemo.com (Sauce Labs public demo shop) |
| Test account | `standard_user` / `secret_sauce` |
| Environment | Chrome, desktop, default window size |
| Date found | 8 December 2026 |
| Type | Functional, order state |
| Severity | Medium |
| Priority | Medium |
| Status | Open |
| Found while running | TC-CHK-07 |

## Summary

After an order is finished, pressing the browser Back button returns to the checkout overview page. The page is still active, shows $0.00 totals, and its Finish button places the order again and shows a second "Thank you for your order!" page.

## Environment

- Site: https://www.saucedemo.com
- Browser: Chrome, desktop
- Account: standard_user
- Cart at the time: Test.allTheThings() T-Shirt (Red) $15.99 and Sauce Labs Fleece Jacket $49.99, total $71.26
- Date and time: 8 December 2026, about 12:59 (Cairo time)

## Steps to reproduce

1. Log in with `standard_user` / `secret_sauce`.
2. Add two products to the cart and go through Checkout with valid customer information.
3. On the overview page, click Finish and wait for "Thank you for your order!".
4. Press the browser Back button.
5. Click Finish on the page that appears.

## Expected result

A finished order cannot be sent again. Going back should show the empty cart, the product list, or a message that the order is already placed, and the Finish button should not be available.

## Actual result

Step 4 opens /checkout-step-two.html again. The page shows Item total: $0, Tax: $0.00 and Total: $0.00, with an active Finish button. Step 5 shows "Checkout: Complete!" and "Thank you for your order!" a second time, for an order with no items and no amount.

## Impact

The user can create a second order record with a zero amount by accident, and the history of the browser no longer matches what really happened. In a real shop this means duplicate orders or a confused customer calling support.

## Notes

- The overview page reads its totals from the cart, so once the cart is cleared the page shows zeros but stays usable. A check on the page that the cart is not empty would stop this.
