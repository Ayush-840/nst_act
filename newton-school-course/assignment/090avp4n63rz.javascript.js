const express = require('express');
const app = express();
app.use(express.json()); 
app.post('/submit', (req, res) => {
  res.json(req.body); // req.body undefined/empty here
});
// TODO: Re-arrange the above in the correct order as per your understanding so that
//       req.body is fully parsed before the /submit handler runs.
//       Do NOT add, remove or rename any other code.
const PORT = 3000;
const server = app.listen(PORT);
module.exports = server;