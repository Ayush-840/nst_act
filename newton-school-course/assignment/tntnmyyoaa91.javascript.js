// app.get("/greet", (req, res) => {
// });
// const port = process.env.PORT;
// app.listen(port, () => {
//   console.log(`Server running on http://localhost:${port}`);
// });
const express = require("express");
const app = express();
const dotenv = require("dotenv");
dotenv.config();
const { validateName } = require("./middleware");
app.get("/greet", validateName, (req, res) => {
    const { name } = req.query;
    return res.status(200).json({
        message: `Hello, ${name}!`
    });
});
const port = process.env.PORT;
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
module.exports = app;