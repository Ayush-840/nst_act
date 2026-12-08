const dotenv = require("dotenv");
const app = http.createServer((req, res) => {
    // Write your routing logic here
    if(req.url==="/login"){
        res.writeHead(200,{"content-Type":"text/plain"});
        res.end("Please Login");
    }else if(req.url==="/dashboard"){
        res.writeHead(200,{"content-Type":"text/plain"});
        res.end("Welcome to your Dashboard");
    }else{
        res.writeHead(404,{"content-Type":"text/plain"});
        res.end("Page Not Found");
    }
});
dotenv.config();
const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
module.exports = app;
const http = require("http");