const http = require('http');
const fs = require('fs');
const server = http.createServer((req, res) => {
  // Your code here
});
server.listen(3000, () => {
  console.log('Server is listening on port 3000');
  if (req.method === "GET" && req.url === "/read"){
  } else{
        res.statusCode = 404;
        res.end("Not Found");
    }
});
module.exports = server;