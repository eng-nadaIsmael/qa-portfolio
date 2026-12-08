# BUG-004: Cart items stay after logout and are visible to the next account on the same browser

| Field | Value |
| --- | --- |
| Site | https://www.saucedemo.com (Sauce Labs public demo shop) |
| Test account | `standard_user` / `secret_sauce`, then `error_user` / `secret_sauce` |
| Environment | Chrome, desktop, default window size |
| Date found | 8 December 2026 |
| Type | Privacy, session handling |
| Severity | Medium |
| Priority | Medium |
| Status | Open |
| Found while running | TC-CART-04 and TC-CART-05, as a follow up check |

## Summary

When a user logs out, the cart is not cleared. The products stay in the browser storage, so the next person who logs in on the same browser sees the previous user's cart, even on a different account.

## Environment

- Site: https://www.saucedemo.com
- Browser: Chrome, desktop
- Accounts: standard_user, then error_user
- Date and time: 8 December 2026, about 13:00 (Cairo time)

## Steps to reproduce

1. Log in with `standard_user` / `secret_sauce`.
2. Add Sauce Labs Backpack to the cart. The badge shows 1.
3. Open the menu and click Logout. The login page appears.
4. Log in again with `error_user` / `secret_sauce`.
5. Look at the cart badge, then open the cart.

## Expected result

The cart is empty after logout, and a different account never sees products that another user added.

## Actual result

The cart badge shows 1 on the first page after login, and the cart holds Sauce Labs Backpack. In DevTools, the localStorage key `cart-contents` still holds the value `[4]` on the login page after logout.

## Impact

On a shared computer, a shop floor, a library or a demo laptop, the next person sees what the previous person was buying. It also makes test results unreliable, because a test that expects an empty cart starts with items in it.

## Notes

- Clearing `cart-contents` on logout, or storing the cart with the session instead of localStorage, would fix it.
- The same behaviour happens after finishing an order and then logging out and in again if items were added after the order.
