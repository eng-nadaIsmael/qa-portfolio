# Test suite 3: Checkout

- Site: https://www.saucedemo.com
- Test account: `standard_user` / `secret_sauce` (demo account listed on the login page)
- Date run: 8 December 2026
- Browser: Chrome, desktop
- Cases: 7

The cart for these cases holds two products: Test.allTheThings() T-Shirt (Red) $15.99 and Sauce Labs Fleece Jacket $49.99, so the item total is $65.98. The payment card and the delivery shown on the overview page are the demo ones the site provides.

| ID | Title | Preconditions | Steps | Expected result | Priority |
| --- | --- | --- | --- | --- | --- |
| TC-CHK-01 | Continue with all the customer fields empty | Two products in the cart, on /cart.html | 1. Click Checkout<br>2. Leave First Name, Last Name and Zip/Postal Code empty<br>3. Click Continue | The user stays on /checkout-step-one.html and sees "Error: First Name is required". No order is created. | High |
| TC-CHK-02 | Continue with only the first name | On /checkout-step-one.html | 1. Type `Nada` in First Name<br>2. Leave Last Name and Zip/Postal Code empty<br>3. Click Continue | The user stays on the same page and sees "Error: Last Name is required". | High |
| TC-CHK-03 | Continue with the first and last name but no postal code | On /checkout-step-one.html | 1. Type `Nada` in First Name<br>2. Type `Ismael` in Last Name<br>3. Leave Zip/Postal Code empty<br>4. Click Continue | The user stays on the same page and sees "Error: Postal Code is required". | High |
| TC-CHK-04 | Order overview shows the right products and totals | On /checkout-step-one.html | 1. Fill First Name `Nada`, Last Name `Ismael`, Zip/Postal Code `44621`<br>2. Click Continue<br>3. Read the overview page | /checkout-step-two.html lists both products with quantity 1 and their prices. Item total: $65.98. Tax: $5.28. Total: $71.26. Payment: SauceCard #31337. Shipping: Free Pony Express Delivery!. | High |
| TC-CHK-05 | Finish the order | On /checkout-step-two.html | 1. Click Finish<br>2. Read the confirmation page<br>3. Look at the cart icon | /checkout-complete.html opens with "Checkout: Complete!" and "Thank you for your order!". The cart badge is gone and the cart button reads "Cart, empty". A Back Home button is shown. | High |
| TC-CHK-06 | Postal code with letters should be rejected | Two products in the cart, on /checkout-step-one.html | 1. Fill First Name `Nada`, Last Name `Ismael`<br>2. Type `ABCDE` in Zip/Postal Code<br>3. Click Continue | The postal code is rejected with a clear message, because a postal code cannot be only letters. The user stays on step one. | Medium |
| TC-CHK-07 | The completed order cannot be sent again with the browser Back button | An order that was just finished, on /checkout-complete.html | 1. Press the browser Back button<br>2. Read the page<br>3. Click Finish if the button is still active | The overview page of a finished order should not open with an active Finish button. The user should see the cart or a message that the order is already placed. | Medium |

Two cases in this suite failed:

- **TC-CHK-06**: the site accepted `ABCDE` as a postal code and moved the order to the overview page. Logged as BUG-003.
- **TC-CHK-07**: Back returned to a live overview page with Item total $0, Tax $0.00 and Total $0.00, and the Finish button still worked. Logged as BUG-002.
