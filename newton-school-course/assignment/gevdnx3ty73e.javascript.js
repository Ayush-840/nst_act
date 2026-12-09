const express = require('express');const app = express();
const apiRouter = express.Router();
// Write your code below:
const apiKeyCheck = (req, res, next) => {
};
apiRouter.get('/status', (req, res) => {
});
app.use('/api', apiRouter);
const port = process.env.PORT || 3000;
app.listen(port, () => { console.log(`Server running at http://localhost:${port}`); });
    const apiKey = req.headers["x-api-key"]
    if(apiKey==="router-secret"){
        next()
    }res.status(401).json({"error": "Unauthorized"})
app.get('/health',(req,res)=>{
    res.status(200).json({"health": "good"})
})
    res.status(200).json({"status": "ok"})
module.exports = app;