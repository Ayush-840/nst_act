const fs = require("fs");
const path = require("path");
// Create an HTTP server
// Read the contents of orders.txt
// Count the total number of orders (each line represents one order)
// Return the result as a JSON response:
// {
//   "totalOrders": 5
// }
// Start the server on port 3000
server.listen(3000,()=>{
    console.log("server in on port 3000")
})
    const filepath=path.join(__dirname,"orders.txt")
const server = http.createServer((req,res)=>{
    fs.readFile(filepath,"utf8",(err,data)=>{
     const totalOrders = data.trim().split("\n").length;
    })
})
     res.end(JSON.stringify({ totalOrders }));   
     res.writeHead(200,{"content-type":"application/json"})
const http = require("http");