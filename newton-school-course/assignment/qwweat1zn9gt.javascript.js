const express = require('express');const app = express();
app.use(express.json());
// Write your code below:
const validateUser = (req, res, next) => {
    const{name,email}=req.body ||{}
    if (
        !name || typeof name !== "string" || name.trim() === "" ||
        !email || typeof email !== "string" || email.trim() === ""
    ) {
        return res.status(400).json({
            error: "name and email are required"
        });
    }
    next();
};
app.use(validateUser)
app.post('/users', (req, res) => {
});
const port = process.env.PORT || 3000;
    const { name } = req.body;
    return res.status(201).json({
        created: name
    });
app.listen(port, () => { console.log(`Server running at http://localhost:${port}`); });
module.exports = app;