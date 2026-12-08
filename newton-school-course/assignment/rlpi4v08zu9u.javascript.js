res.writeHead(200,{
      "content-Type":"text/plain"
    });
    res.end("About Us Page");
  }
  else{
    res.writeHead(404,{"content-Type":"text/plain"});
    res.end("Not Found");
  }
});
server.listen(3000, () => {
  console.log('Server running on port 3000');
});
module.exports = server;
  if(req.url==="/about"){
  // Your routing logic here
const server = http.createServer((req, res) => {
const http = require('http');