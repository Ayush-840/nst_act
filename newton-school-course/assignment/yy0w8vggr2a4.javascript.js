const { application } = require('express');
dotenv.config();
let count=0;
const app = http.createServer((req, res) => {
    // Write your logic here
    if(req.method==="GET" && req.url=="/visit"){
        count+=1
        res.writeHead(200,{"content-type":"application/json"});
        res.end(JSON.stringify({count}))
    }
    else{res.writeHead(404,{"content-type":"application/json"})
    res.end(JSON.stringify({message:"Not Found"}))}
});
const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
module.exports = app;
const dotenv = require('dotenv');
const http = require('http');