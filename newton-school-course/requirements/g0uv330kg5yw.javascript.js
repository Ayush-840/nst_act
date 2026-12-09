const path = require("path");
const app = express();
app.use(express.json());
let filepath = path.join(__dirname,"../notes")
// TODO: store absolute path to notes folder in above variable
let NOTES_DIR = "";
NOTES_DIR = filepath
// TODO: create your routes here
app.post("/notes",(req,res)=>{
res.status(201).json({title,content})
})
app.get("/notes/:title",(req,res)=>{
  res.status(200).json({title,content})
})
// res.status(404).json({"error":"Note not found"})
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}
module.exports = { app, NOTES_DIR };