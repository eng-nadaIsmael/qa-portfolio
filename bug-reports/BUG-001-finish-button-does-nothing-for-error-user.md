
# BUG-001: Finish button does nothing on the checkout overview page for the account error_user

| Field | Value |
| --- | --- |
| Site | https://www.saucedemo.com (Sauce Labs public demo shop) |
| Test account | `error_user` / `secret_sauce`, one of the demo accounts listed on the login page |
| Environment | Chrome, desktop, default window size |
| Date found | 8 December 2026 |
| Type | Functional |
| Severity | High |
| Priority | High |
| Status | Open |
| Found while running | TC-CHK-05 |

## Summary

On the checkout overview page, clicking Finish does nothing for the account error_user. The order is never placed, the page does not change and no message is shown, so the user cannot tell if the click worked.

## Environment

- Site: https://www.saucedemo.com
- Browser: Chrome, desktop
- Account: error_user (demo account published on the login page)
- Cart at the time: Sauce Labs Backpack, quantity 1, order total $32.39
- Date and time: 8 December 2026, about 13:00 (Cairo time)

## Steps to reproduce

1. Open https://www.saucedemo.com and log in with `error_user` / `secret_sauce`.
2. Add Sauce Labs Backpack to the cart.
3. Click the cart icon, then click Checkout.
4. Fill First Name `Nada`, Last Name `Ismael`, Zip/Postal Code `44621` and click Continue.
5. On the Checkout: Overview page, click Finish.
6. Click Finish a second time.

## Expected result

The order confirmation page opens with "Checkout: Complete!" and "Thank you for your order!", the cart is emptied and the cart badge disappears, the same way it works for standard_user.

## Actual result

Nothing happens. After each click the page stays on /checkout-step-two.html, the total still shows $32.39, the cart badge still shows 1 and no error message appears. The console shows no message either.

## Impact

A user on this account cannot place an order at all. Because there is no error message, the user will click Finish again and again and will not know whether the order went through.

## Notes

- The same steps with `standard_user` reach the confirmation page on the first click, so the problem is not in the checkout data or the cart contents.
- The site publishes error_user as a demo account for testing practice, so this is most likely a deliberate defect. I report it the same way I would report it in a real product, because the symptom and the reproduction steps are what matter.
