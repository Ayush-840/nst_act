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
    if(req.method==="GET"){
        console.log("Fetching users...")
    }if(req.method==="POST"){
        console.log("Creating user...")
    }else{
        console.log("Not Found")
    }
module.exports = app;