const dotenv = require("dotenv");
dotenv.config();
const app = http.createServer((req, res) => {
    // Write your route handling logic here
    const pages={
        "/":"   Welcome to Services Page",
        "/team": "Welcome to Team Page",
        "/careers": "Welcome to Careers Page"
    }
});
const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
module.exports = app;
const http = require("http");