# Test suite 1: Sign up and login

- Sites: https://www.saucedemo.com (login) and https://automationexercise.com (sign up and login)
- Date run: 8 December 2026, desktop Chrome
- Cases: 11

Both sites publish their own test accounts. On saucedemo.com the password for every demo account is `secret_sauce`.

## 1.1 Login on saucedemo.com

| ID | Title | Preconditions | Steps | Expected result | Priority |
| --- | --- | --- | --- | --- | --- |
| TC-LOG-01 | Login with valid credentials | Login page open | 1. Type `standard_user` in Username<br>2. Type `secret_sauce` in Password<br>3. Click Login | The Products page opens at /inventory.html. Six products are listed. The cart button reads "Cart, empty". No error message. | High |
| TC-LOG-02 | Login with both fields empty | Login page open | 1. Leave Username and Password empty<br>2. Click Login | The user stays on the login page. A red banner reads "Epic sadface: Username is required". No navigation happens. | High |
| TC-LOG-03 | Login with username and no password | Login page open | 1. Type `standard_user` in Username<br>2. Leave Password empty<br>3. Click Login | The user stays on the login page. A red banner reads "Epic sadface: Password is required". | High |
| TC-LOG-04 | Login with a wrong password | Login page open | 1. Type `standard_user` in Username<br>2. Type `wrong_password` in Password<br>3. Click Login | The user stays on the login page. A red banner reads "Epic sadface: Username and password do not match any user in this service". | High |
| TC-LOG-05 | Login with a locked out account | Login page open | 1. Type `locked_out_user` in Username<br>2. Type `secret_sauce` in Password<br>3. Click Login | The user stays on the login page. A red banner reads "Epic sadface: Sorry, this user has been locked out." | Medium |
| TC-LOG-06 | Error banner and typed password after a failed login | A failed login with a wrong password | 1. Read the red banner<br>2. Change the username without dismissing the banner<br>3. Look at the banner and at the Password field | The banner should clear when the user starts typing again, so an old message is not shown next to new input. The password field should be empty after a failed login. | Low |

TC-LOG-06 failed when I ran it: the banner stays until the X is clicked and the typed password stays in the field. I noted it as a usability point, not a bug, because the login itself works.

## 1.2 Sign up and login on automationexercise.com

| ID | Title | Preconditions | Steps | Expected result | Priority |
| --- | --- | --- | --- | --- | --- |
| TC-SIGN-01 | Sign up with both fields empty | Sign up / Login page open | 1. Scroll to "New User Signup!"<br>2. Leave Name and Email Address empty<br>3. Click Signup | The form is not sent. The browser shows "Please fill out this field." on Name and on Email Address. The user stays on /login. | High |
| TC-SIGN-02 | Sign up with an invalid email | Sign up / Login page open | 1. Type `Nada QA` in Name<br>2. Type `abc` in Email Address<br>3. Click Signup | The form is not sent. The browser shows "Please include an '@' in the email address. 'abc' is missing an '@'." The user stays on /login. | High |
| TC-SIGN-03 | Sign up with an email that is already registered | Sign up / Login page open | 1. Type `Nada QA` in Name<br>2. Type `test@test.com` in Email Address<br>3. Click Signup | The site refuses the sign up and tells the user why. The page goes to /signup and shows "Email Address already exist!". | High |
| TC-SIGN-04 | Login with a wrong password | Sign up / Login page open | 1. Type a valid email in Email Address<br>2. Type a wrong password in Password<br>3. Click Login | The user stays on /login and sees "Your email or password is incorrect!". | High |
| TC-SIGN-05 | Login with both fields empty | Sign up / Login page open | 1. Leave Email Address and Password empty<br>2. Click Login | The form is not sent. The browser shows "Please fill out this field." on both fields. The user stays on /login. | Medium |
