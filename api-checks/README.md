# API checks with Postman

A small collection I use to practise API testing. It runs against two public practice APIs, so there is no login and no private data: jsonplaceholder.typicode.com for the basics, and the products list endpoint of automationexercise.com for a real practice site.

## What is inside

| Request | What it checks |
| --- | --- |
| 1. Get one post (valid id) | Status 200, JSON content type, id and userId are 1, the title is a text value that is not empty |
| 2. Get one post (id that does not exist) | Status 404 and an empty JSON object in the body |
| 3. Get the posts of one user | Status 200, the list has 10 posts, every post belongs to user 1 |
| 4. Get one user | Status 200, id is 1, the user has an email and a city |
| 5. Create a post | Status 201, the answer sends back the title I posted, a new id is created |
| 6. Get the product list | Status 200, responseCode 200 inside the body, 34 products, JSON content type |

## How to run it

1. Open Postman and click Import.
2. Choose the file `qa-practice-apis.postman_collection.json` from this folder.
3. Click the collection name in the sidebar, then click Run, then click Run QA practice - public demo APIs.
4. Open the results tab and read the tests for each request. Green means the test passed.

## What I check in each request

- The status code.
- The Content-Type header, so the client knows what it is reading.
- The fields in the body and their types.
- That a filtered list only holds the values I asked for.
- That a POST answers with 201 and sends back the values I sent.

## Results when I ran it

I ran the collection on 8 December 2026. Five of the six requests passed completely. Request 6 has one failing test: the endpoint sends a JSON body with the header `Content-Type: text/html`. I logged that as BUG-006 in `bug-reports/`.

## Note

This is my own practice work on public demo APIs. Nothing here comes from a real customer system.
