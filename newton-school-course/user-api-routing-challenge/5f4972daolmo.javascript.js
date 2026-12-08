// Write your route handling logic here
});
const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
    }else if(req.method==="POST" && req.url==="/users"){
        res.end("User created")
    }else{
        res.end("Not Found")
    }
module.exports = app;
        res.writeHead(201,{"content-type":"text/plain"})
        res.writeHead(404,{"content-type":"text/plain"})
        console.log("Creating user..." )
        res.end("Fetching users...")
        res.writeHead(200,{"content-type":"text/plain"})
    if(req.method==="GET" && req.url==="/users"){
const app = http.createServer((req, res) => {
dotenv.config();
const dotenv = require("dotenv");
const http = require("http");