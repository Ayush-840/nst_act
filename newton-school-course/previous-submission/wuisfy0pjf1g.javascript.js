// Create API here
app.get("/validatepost", (req, res) => {
    const { title, content } = req.query;
    if (!title || !content || title.trim() === "" || content.trim() === "") {
        return res.status(400).json({
            error: "Both title and content are required and cannot be empty."
        });
    }
    return res.status(200).json({
        message: "Validation successful",
        post: {
            title: title,
            content: content
        }
    });
});
app.listen(port, () => {
    console.log(`App listening at http://localhost:${port}`);
});
module.exports = { app };
const port = 3000;
const app = express();
const express = require('express');