# QA practice portfolio - Nada Ismael

Junior QA tester in Cairo, Egypt. I study Computer Science at Arab Open University (expected graduation 2028), and I have done two internships: software testing at ITE Corp (July to August 2026) and frontend development at Nellfy (July to August 2025).

I built this repository to show how I test: how I plan test cases before I start clicking, and how I write a bug report so a developer can reproduce it without coming back to ask me questions.

Everything here is practice work. I tested public demo websites that are open for testing practice. None of it is work I did for ITE Corp or for any employer. Every test case and bug report names the site and the test account, so you can open it and check my work yourself.

## What is in the repository

| Folder | What is inside |
| --- | --- |
| `test-cases/` | 25 test cases in three suites: sign up and login, product list and cart, checkout |
| `bug-reports/` | 6 bug reports in Jira style, from the bugs I found while running the test cases | 
| `api-checks/` | A small Postman collection that checks public demo APIs, with tests written inside the requests |
| `automation/` | A Playwright suite in JavaScript, 5 tests against saucedemo.com, including a reproduction of BUG-002 |
## Sites I tested

- https://www.saucedemo.com - the Sauce Labs public demo shop, built for testing practice. I tested login, product list, sorting, cart and checkout there.
- https://automationexercise.com - a public practice site with a real registration flow. I tested the sign up and login forms.
- https://automationexercise.com/api and https://jsonplaceholder.typicode.com - practice APIs I called from Postman.

## Tools I used

Chrome and Chrome DevTools to read the page, the console, the network requests and local storage. Postman to send requests and write tests inside the collection. Git and GitHub to publish this. Markdown to write the cases and the reports. Playwright with Node.js to write and run the automated tests in `automation/`. 

Tools I also work with: Jira, SQL, JavaScript, HTML and CSS.

## How to read the test cases

Every suite is a table with six columns: ID, title, preconditions, steps, expected result, and priority. High priority means a main flow a customer uses every day. Medium means an important but secondary flow. Low means a small check.

I ran every case once on 8 December 2026, in desktop Chrome. Where the site did not do what the expected result says, the bug number is written at the end of the expected result, and the full report is in `bug-reports/`.

## How to read the bug reports

Each report has the same parts as the tickets I wrote in Jira: a summary, the environment, the steps to reproduce, the expected result, the actual result, the severity and the priority.

Severity is how bad the problem is for the product. Priority is how soon it should be fixed. A low severity bug in a main flow can still have a high priority.

| Bug | Short summary | Severity |
| --- | --- | --- |
| BUG-001 | Finish button does nothing for the demo account error_user, so the order cannot be placed | High |
| BUG-002 | Browser Back after a completed order returns to a live overview page that places the order again | Medium |
| BUG-003 | Checkout accepts an invalid postal code and a first name made of spaces | Medium |
| BUG-004 | Cart items stay after logout and are visible to the next account on the same browser | Medium |
| BUG-005 | Sorting has no effect for the demo account problem_user | Medium |
| BUG-006 | The products list API returns JSON with the Content-Type text/html | Low |

## What I would test next

- The full registration on automationexercise.com with a new email, including the account information form and the password rules.
- The same main flows on a phone size viewport.
- Negative tests on the API collection, for example a POST with a missing field.

## Contact

GitHub: https://github.com/eng-nadaismael
