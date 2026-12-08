const http = require('http');
const server = http.createServer((req, res) => {
  // Your code here
});
server.listen(3000, () => {
  console.log('Server listening on port 3000');
});
  if(req.method==="GET" && req.url==="/"){
    res.writeHead(200,{"content-type":"text/plain"})
  }
    res.end()
module.exports = { server };