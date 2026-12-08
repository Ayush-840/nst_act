}
    else if (req.url === "/team") {
        file = "team.html";
    }
    else if (req.url === "/careers") {
        file = "careers.html";
    }
    else {
        file = "error.html";
        res.statusCode = 404;
    }
    res.setHeader("Content-Type", "text/html");
    fs.readFile("src/project/" + file, "utf8", (err, data) => {
        if (err) {
            res.statusCode = 500;
            res.end("Internal Server Error");
            return;
        }
        res.end(data);
    });
});
        file = "services.html";
    if (req.url === "/") {
    let file = "";
const app = http.createServer((req, res) => {
dotenv.config();
const fs = require("fs");
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {