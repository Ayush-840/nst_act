# Reseller cart: route by HTTP method with the minicart docs

## Course Context
**Course:** Newton School Course  
**Problem Slug:** `oqv6xqwtfuip`  
**Submission Time:** 2026-12-08T17:18:44.414Z

## Problem Statement

Tanvi is building the cart service for a Meesho reseller&#39;s store with the plain Node.js http module, with no Express. Routing is done by hand from req.method and req.url. The team already has a small library called minicart that holds the cart and sends JSON. You have not used it before. Read its docs, then write the request handler.

Docs: minicart

const cart = require('minicart');

cart.list() returns an Array of cart lines
 One line: { sku, qty }. SKUs are stored in UPPER CASE,
 for example "TSH-101".

cart.remove(sku) removes one line from the cart
 Returns the removed line { sku, qty }.
 Returns undefined when no line has that sku.
 The match is exact and case-sensitive: "tsh-101" does not
 match "TSH-101".

cart.send(res, body, status) sends a JSON response and ends it
 res the response object of the request
 body any value. It is sent as JSON.
 status HTTP status code as a Number. Optional, default 200.
 Note the order: the body comes BEFORE the status.
 It also sets the Content-Type header. Call it once per request.

Your task

Complete handle(req, res). The same function would be passed to http.createServer. A cart line is one product in the cart with its quantity. The judge fills the cart from the input before the first request (see Input), so you do not create the cart or add lines to it. Use cart.send to send each response.

 * 1. GET /cart: respond 200 with the array of cart lines.

 * 2. DELETE /cart/&lt;sku&gt;: remove that line. The sku in the URL comes in lower case, for example /cart/tsh-101. If a line was removed, respond 200 with { "removed": &lt;the removed line&gt; }. If the cart has no such line, respond 404 with { "error": "not in cart" }.

 * 3. Any other HTTP method (POST, PUT, PATCH and so on) on /cart or /cart/&lt;sku&gt;: respond 405 with { "error": "method not allowed" } and change nothing in the cart.

Every request must get exactly one response. Do not create a server and do not call listen().

### Input
You do not read the input yourself. The judge reads it, fills the cart and calls your handler.* Line 1: N, the number of cart lines in the starting cart.
* Next N lines: one cart line each, as &lt;SKU&gt; &lt;qty&gt;, SKU in upper case, separated by a single space. The judge puts them in the cart in this order before the first request.
* Every line after that: one request, written as &lt;METHOD&gt; &lt;url&gt;, for example DELETE /cart/mug-220. The judge calls your handle(req, res) once per request line, in order, with req.method and req.url set.
The requests of one input share one cart, so a line removed by an earlier request stays removed.

Sample input (paste it into the custom input box):4
TSH-101 2
MUG-220 1
SAR-315 1
EAR-408 3
DELETE /cart/mug-220
GET /cartPress Run with your own data to check your code. The hidden tests use this same format with different carts and requests.

### Output
You do not print anything. For each request the judge prints one line with the request, the status code your handler sent and the JSON body it sent:&lt;METHOD&gt; &lt;url&gt; -&gt; &lt;status&gt; &lt;body&gt;If your handler does not respond, the line ends with NO RESPONSE. If it throws, the line ends with ERROR and the message.

### Example
Both examples start from the same cart: TSH-101 (qty 2), MUG-220 (qty 1), SAR-315 (qty 1), EAR-408 (qty 3). It is the first five lines of each input.

Example 1
Input4
TSH-101 2
MUG-220 1
SAR-315 1
EAR-408 3
DELETE /cart/mug-220
PUT /cart
DELETE /cart/pen-999OutputDELETE /cart/mug-220 -&gt; 200 {"removed":{"sku":"MUG-220","qty":1}}
PUT /cart -&gt; 405 {"error":"method not allowed"}
DELETE /cart/pen-999 -&gt; 404 {"error":"not in cart"}The URL holds mug-220 and the cart stores MUG-220; they name the same line, so it is removed and sent back with 200. PUT is not GET or DELETE, so it gets 405 and the cart does not change. No line in the cart is PEN-999, so the third request gets 404.

Example 2
Input4
TSH-101 2
MUG-220 1
SAR-315 1
EAR-408 3
DELETE /cart/ear-408
DELETE /cart/tsh-101
GET /cartOutputDELETE /cart/ear-408 -&gt; 200 {"removed":{"sku":"EAR-408","qty":3}}
DELETE /cart/tsh-101 -&gt; 200 {"removed":{"sku":"TSH-101","qty":2}}
GET /cart -&gt; 200 [{"sku":"MUG-220","qty":1},{"sku":"SAR-315","qty":1}]The first two requests each remove one line. The three requests share one cart, so the GET that follows lists only the two lines that are left, in their original order.

The hidden tests use other carts and other requests.

## Solution

```js
// The judge calls handle(req, res) the same way http.createServer(handle) would.
// req.method and req.url are set. Do not call listen().


const cart = require('minicart');
function handle(req, res) {
    const method = req.method;
    const url = req.url;
    // 1. GET /cart
    if (method === "GET" && url === "/cart") {
        cart.send(res, cart.list(), 200);
        return;
    }

    // 2. DELETE /cart/<sku>
    if (method === "DELETE" && url.startsWith("/cart/")) {
        const sku = url.split("/")[2].toUpperCase();

        const removed = cart.remove(sku);

        if (removed === undefined) {
            cart.send(res, { error: "not in cart" }, 404);
            return;
        }

        cart.send(res, { removed: removed }, 200);
        return;
    }

    // 3. Any other method on cart routes
    if (url === "/cart" || url.startsWith("/cart/")) {
        cart.send(res, { error: "method not allowed" }, 405);
        return;
    }

    // Fallback for any other URL
    cart.send(res, { error: "not found" }, 404);
}
```

---
*Auto-generated by [UniSync Chrome Extension](https://github.com).*
