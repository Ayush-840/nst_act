const server = http.createServer((req, res) => {
  // Your code here
  res.writeHead(200,{
    "content-type":"text/plain"
  });
  res.end(`Hello World`);
});
server.listen(3000, () => {
  console.log('Server is running on port 3000');
});
module.exports = server;
const { text } = require('stream/consumers');
const http = require('http');