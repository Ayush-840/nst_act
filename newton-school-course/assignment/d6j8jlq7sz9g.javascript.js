const app = http.createServer((req, res) => {
    if (req.method === 'POST' && req.url === '/feedback') {
        let bodyChunks = '';
        // Apply an event listener to collect the incoming data chunks
        req.on('____', (chunk) => {
            // Your code here
        });
        // Apply an event listener for when the data transmission is complete
        req.on('____', () => {
            // Your code here: 
            // - Parse it as JSON
            // - Log the object to the console
            res.writeHead(201, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ status: "Success" }));
        });
    } 
    else {
    }
})
const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
module.exports = app;
dotenv.config();
const dotenv = require('dotenv');
const http = require('http');