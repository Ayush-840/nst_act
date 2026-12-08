const http = require('http');
const app = http.createServer((req, res) => {
    const user = {
        name: 'John'
    };
    res.writeHead(200,{'Content-Type': 'application/json'})
    // BUG: Fix the lines below so the server
    // returns a proper JSON response
    res.end(JSON.stringify(user));
});
// DO NOT MODIFY BELOW THIS LINE
if (require.main === module) {
    app.listen(3000, () => {
        console.log('Server running on http://localhost:3000');
    });
}
module.exports = { app };