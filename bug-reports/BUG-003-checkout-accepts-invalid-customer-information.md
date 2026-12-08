# BUG-003: Checkout accepts an invalid postal code and a first name made only of spaces

| Field | Value |
| --- | --- |
| Site | https://www.saucedemo.com (Sauce Labs public demo shop) |
| Test account | `standard_user` / `secret_sauce` |
| Environment | Chrome, desktop, default window size |
| Date found | 8 December 2026 |
| Type | Validation |
| Severity | Medium |
| Priority | Medium |
| Status | Open |
| Found while running | TC-CHK-06 |

## Summary

The checkout form only checks that the three customer fields are not empty. It does not check the format. A postal code made only of letters and a first name made only of spaces are both accepted, and the order continues to the overview page.

## Environment

- Site: https://www.saucedemo.com
- Browser: Chrome, desktop
- Account: standard_user
- Cart at the time: two products, item total $65.98
- Date and time: 8 December 2026, about 13:00 (Cairo time)

## Steps to reproduce

1. Log in with `standard_user` / `secret_sauce` and add two products to the cart.
2. Click the cart icon, then Checkout.
3. Case A: fill First Name `Nada`, Last Name `Ismael`, Zip/Postal Code `ABCDE`, then click Continue.
4. Case B: fill First Name with three spaces, Last Name `Ismael`, Zip/Postal Code `12345`, then click Continue.

## Expected result

The form rejects a postal code that contains no digits and a name that contains no visible characters, shows a message next to the field, and keeps the user on step one.

## Actual result

In both cases the site accepts the values and opens /checkout-step-two.html with the order overview, ready to finish the order. The fields also have no maximum length, so a very long value is accepted as well.

## Impact

Delivery details with no digits cannot be used by a delivery service, and an empty name makes the order impossible to match to a customer. In a real shop this creates orders that support has to fix by hand.

## Notes

- Small wording mismatch on the same page: the field label is "Zip/Postal Code" and the error message says "Postal Code is required". Worth making the two match while fixing the validation.
- The same field accepted the value in the checkout form only. This is the form at /checkout-step-one.html.
