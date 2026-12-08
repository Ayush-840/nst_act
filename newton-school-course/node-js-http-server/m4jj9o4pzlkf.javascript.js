// Your code here
});
//write your code to listen to port 3000
const server = http.createServer((req, res) => {
const http = require('http');
server.listen(3000,()=>{
  console.log("port")
})
  res.writeHead(200,{"content-type":'text/plain'})
  res.end('Hello World')
module.exports = server;