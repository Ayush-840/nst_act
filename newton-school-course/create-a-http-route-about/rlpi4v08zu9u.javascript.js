const server = http.createServer((req, res) => {
  // Your routing logic here
});
server.listen(3000, () => {
  console.log('Server running on port 3000');
});
  if(req.url==='/about'){
    res.writeHead(200,{"content-type":"text/plain"})
  }else{
    res.end("About Us Page")
    res.writeHead(400,{"content-type":"text/plain"})
  }
module.exports = server;
    res.end("Not Found")
const http = require('http');