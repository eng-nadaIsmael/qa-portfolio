# Test suite 2: Product list and cart

- Site: https://www.saucedemo.com
- Test account: `standard_user` / `secret_sauce` (demo account listed on the login page)
- Date run: 8 December 2026
- Browser: Chrome, desktop
- Cases: 7

All cases start from the Products page at /inventory.html unless the preconditions say otherwise.

| ID | Title | Preconditions | Steps | Expected result | Priority |
| --- | --- | --- | --- | --- | --- |
| TC-CART-01 | Product list shows every product with its details | Logged in as standard_user | 1. Open /inventory.html<br>2. Read the list from top to bottom<br>3. Check the sort dropdown | Six products are listed, each with an image, a name, a description, a price and an Add to cart button: Sauce Labs Backpack $29.99, Sauce Labs Bike Light $9.99, Sauce Labs Bolt T-Shirt $15.99, Sauce Labs Fleece Jacket $49.99, Sauce Labs Onesie $7.99, Test.allTheThings() T-Shirt (Red) $15.99. The sort dropdown shows "Name (A to Z)". | Medium |
| TC-CART-02 | Sort by price, low to high | Logged in as standard_user | 1. Open the sort dropdown<br>2. Choose "Price (low to high)"<br>3. Read the prices in order | The prices are in this order: $7.99, $9.99, $15.99, $15.99, $29.99, $49.99. | Medium |
| TC-CART-03 | Sort by name, Z to A | Logged in as standard_user | 1. Open the sort dropdown<br>2. Choose "Name (Z to A)"<br>3. Read the product names in order | The first product is Test.allTheThings() T-Shirt (Red) and the last one is Sauce Labs Backpack. | Medium |
| TC-CART-04 | Add one product to the cart | Logged in as standard_user, cart empty | 1. Click Add to cart on Sauce Labs Backpack<br>2. Look at the product button and at the cart icon | The button changes to Remove. The cart badge shows 1. The cart button reads "Cart, 1 items". | High |
| TC-CART-05 | Add a second product to the cart | Logged in as standard_user, one product already in the cart | 1. Click Add to cart on a second product<br>2. Look at the cart icon | The cart badge shows 2 and the cart button reads "Cart, 2 items". | High |
| TC-CART-06 | Remove the only product from the cart page | Logged in as standard_user, one product in the cart | 1. Click the cart icon<br>2. On /cart.html click Remove on the product | The product disappears from the cart. The cart page becomes empty. The badge disappears and the cart button reads "Cart, empty". | High |
| TC-CART-07 | Open a product detail page | Logged in as standard_user | 1. Click the product name Sauce Labs Backpack<br>2. Read the page<br>3. Click Back to products | The page /inventory-item.html?id=4 opens with the product name, the description, the price $29.99 and an Add to cart button. Back to products returns to /inventory.html with the same list. | Low |
