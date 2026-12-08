const http = require('http');
const server = http.createServer((req, res) => {
  // Your routing logic here
});
server.listen(3000, () => {
  console.log('Server running on port 3000');
});
module.exports = server;