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