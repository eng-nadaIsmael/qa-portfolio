# BUG-005: The sort dropdown has no effect for the account problem_user

| Field | Value |
| --- | --- |
| Site | https://www.saucedemo.com (Sauce Labs public demo shop) |
| Test account | `problem_user` / `secret_sauce`, one of the demo accounts listed on the login page |
| Environment | Chrome, desktop, default window size |
| Date found | 8 December 2026 |
| Type | Functional |
| Severity | Medium |
| Priority | Medium |
| Status | Open |
| Found while running | TC-CART-02 and TC-CART-03, repeated on problem_user |

## Summary

On the Products page the sort dropdown does not sort anything for the account problem_user. After choosing an option the dropdown goes back to "Name (A to Z)" and the product order stays the same.

## Environment

- Site: https://www.saucedemo.com
- Browser: Chrome, desktop
- Account: problem_user
- Date and time: 8 December 2026, about 13:00 (Cairo time)

## Steps to reproduce

1. Log in with `problem_user` / `secret_sauce`.
2. Open the sort dropdown and choose "Price (low to high)".
3. Read the prices in the order they appear.
4. Choose "Name (Z to A)" and read the product names in order.

## Expected result

Step 2 shows the prices from $7.99 to $49.99, and the dropdown keeps "Price (low to high)". Step 4 shows Test.allTheThings() T-Shirt (Red) first and Sauce Labs Backpack last, the same way it works for standard_user.

## Actual result

The dropdown goes back to "Name (A to Z)" right after the choice, and the order never changes: Backpack, Bike Light, Bolt T-Shirt, Fleece Jacket, Onesie, T-Shirt (Red) with prices $29.99, $9.99, $15.99, $49.99, $7.99, $15.99.

## Impact

The user cannot sort products, which is the main way to compare prices in a shop with a long list. The control also lies about the state it is in, so the user thinks a sort is applied when it is not.

## Notes

- The same steps work correctly for standard_user, so the data is fine and the problem is in how the page handles the sort for this account.
- A separate observation on the same account, not covered by this report: all six product images show the same placeholder image (/assets/sl-404-Cq1a9k9X.jpg). I would log that as its own bug, because the steps and the fix are different.
