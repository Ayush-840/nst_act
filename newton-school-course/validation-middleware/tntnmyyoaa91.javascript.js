app.get("/greet",validateName, (req, res) => {
});
const port = process.env.PORT;
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
const dotenv = require("dotenv");
dotenv.config();
const { validateName } = require("./middleware");
  const name = req.query
  res.status(200).json({message: `Hello, ${name}!`})
});