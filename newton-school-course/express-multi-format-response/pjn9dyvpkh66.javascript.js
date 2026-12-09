app.get("/text",(req,res)=>{
    res.type("text/plain").send("This is plain text");
})
app.get("/json", (req, res) => {
    res.json({
        status: "success",
        data: "JSON format"
    });
});
// TODO: Create a GET route for /json that returns a JSON object
// { "status": "success", "data": "JSON format" }
app.get("/html", (req, res) => {
    res.type("text/html").send("<h1>Welcome to HTML format</h1>");
});
// TODO: Create a GET route for /html that returns HTML content
// "<h1>Welcome to HTML format</h1>"
app.get("/csv", (req, res) => {
    res.type("text/csv").send("id,name\n1,Rahul\n2,Priya");
})
// TODO: Create a GET route for /csv that returns CSV formatting data
// "id,name\n1,Rahul\n2,Priya" and sets the text/csv Content-Type header
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
module.exports = { app };
// "This is plain text"
// TODO: Create a GET route for /text that returns plain text
const PORT = 3000;
const app = express();
const express = require("express");