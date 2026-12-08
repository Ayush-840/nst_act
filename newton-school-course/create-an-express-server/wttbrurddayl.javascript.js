const express = require('express');
const app = express();
const port = 3000;
app.get("/",(req,res)=>{
app.listen(3000)
    res.send("We are learning Express")
})
module.exports = { app };