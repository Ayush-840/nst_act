const dotenv = require("dotenv");
const app = http.createServer((req, res) => {
    // Write your routing logic here
});
dotenv.config();
const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
    if(req.url==="/login"){
        res.writeHead(200,{"content-type":"text/plain"})
    }else if(req.url==="/dashboard"){
        res.end("Please Login")
        res.writeHead(200,{"content-type":"text/plain"})
    }else{
        res.end("Welcome to your Dashboard")
        res.writeHead(400,{"content-type":"text/plain"})
    }
        res.end("Page Not Found")
module.exports = app;
const http = require("http");