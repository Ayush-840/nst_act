const dotenv = require("dotenv");
dotenv.config();
const app = http.createServer((req, res) => {
    // Write your route handling logic here
});
const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
const http = require("http");
    if(req.method==="GET" && req.url==="/users"){
        res.end("Fetching users...")
    }if(req.method==="POST" && req.url==="/users"){
        res.end("User created")
    }else{
        res.end("Not Found")
    }
module.exports = app;
        res.writeHead(200,{"content-type":"text/plain"})
        res.writeHead(201,{"content-type":"text/plain"})
        res.writeHead(404,{"content-type":"text/plain"})
        console.log("Creating user..." )