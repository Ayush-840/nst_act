module.exports = server;
});
    console.log(`Server listening on port ${PORT}`);
server.listen(PORT, () => {
    }
});
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
    } else {
        });
            res.writeHead(200, { 'Content-Type': 'text/plain' });
            res.end(data);
                return;
            }
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Internal Server Error');
    if (method === 'GET' && pathname === '/read') {
        // Async read operation using fs.readFile
        fs.readFile(FILE_PATH, 'utf-8', (err, data) => {
    const pathname = parsedUrl.pathname;
    const method = req.method;
const server = http.createServer((req, res) => {
    const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
const PORT = 3000;
const FILE_PATH = path.join(__dirname, 'message.txt');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');