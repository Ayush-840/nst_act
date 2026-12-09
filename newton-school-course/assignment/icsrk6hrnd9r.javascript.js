const express = require('express');const app = express();
app.use(express.json());
const VALID_USERNAME = 'newton';
const VALID_PASSWORD = 'school123';
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
        return res.status(200).json({
            token: 'abc123'
        });
    }
    return res.status(401).json({
        error: 'Invalid credentials'
    });
});
const port = process.env.PORT || 3000;
app.listen(port, () => { console.log(`Server running at http://localhost:${port}`); });
module.exports = app;