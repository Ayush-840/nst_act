const dotenv = require('dotenv');
dotenv.config();
const app = http.createServer((req, res) => {
    // Write your logic here
});
const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
const http = require('http');
let count=0
    if(req.method==="GET" && req.url==="/visit"){
        count = count+1
    }else{
        res.writeHead(404,{"content-type":"application/json "})
    }
        res.end(JSON.stringify({message:"Not Found"}))
        res.writeHead(200,{"content-type":"application/json"})
        res.end(JSON.stringify({ count: count }));
module.exports = app;