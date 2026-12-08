# BUG-006: The products list API returns a JSON body with the Content-Type text/html

| Field | Value |
| --- | --- |
| Site | https://automationexercise.com/api/productsList |
| Tool | Postman, and a plain GET request |
| Environment | Postman on Windows, Chrome, 8 December 2026 |
| Date found | 8 December 2026 |
| Type | API |
| Severity | Low |
| Priority | Low |
| Status | Open |
| Found while running | api-checks collection, request 6 |

## Summary

The products list endpoint answers with a JSON body but sends the header `Content-Type: text/html`. Any client that trusts the header will treat the answer as a web page instead of JSON.

## Environment

- Endpoint: `GET https://automationexercise.com/api/productsList`
- Tool: Postman, and `curl` for a second check
- Date and time: 8 December 2026, about 13:02 (Cairo time)

## Steps to reproduce

1. Open Postman and create a GET request to `https://automationexercise.com/api/productsList`.
2. Click Send.
3. Look at the Body tab and at the Headers tab.

## Expected result

The status is 200, the header is `Content-Type: application/json; charset=utf-8`, and the body is the JSON object with `responseCode` 200 and a list of 34 products.

## Actual result

The status is 200 and the body is valid JSON with `responseCode` 200 and 34 products, but the header is `Content-Type: text/html; charset=utf-8`. A client that checks the header before parsing will reject the answer, and a browser tab shows the JSON as plain text.

## Impact

Clients that validate the content type will fail to read the product list even though the data is correct. It also makes the API look inconsistent next to the other endpoints on the same site.

## Notes

- `curl -i` shows the same header, so it is the server and not a Postman setting.
- A test in the Postman collection in `api-checks/` checks this header on purpose. That request fails today, which is how I found the problem.
