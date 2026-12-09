if (!title || content === undefined) {
    return res.status(400).json({ error: 'Title and content are required' });
  }
  const filePath = path.join(NOTES_DIR, `${title}.txt`);
  try {
    fs.writeFileSync(filePath, content, 'utf8');
    return res.status(201).json({ title, content });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to save note' });
  }
});
// GET /notes/:title - Read <title>.txt from NOTES_DIR
app.get('/notes/:title', (req, res) => {
  const { title } = req.params;
  const filePath = path.join(NOTES_DIR, `${title}.txt`);
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: 'Note not found' });
  }
  try {
    const content = fs.readFileSync(filePath, 'utf8');
  const { title, content } = req.body;
app.post('/notes', (req, res) => {
// POST /notes - Create a new note file (<title>.txt) inside NOTES_DIR
fs.mkdirSync(NOTES_DIR, { recursive: true });
// Ensure the notes directory exists
const NOTES_DIR = path.join(__dirname, '..', 'notes');
app.use(express.json());
const app = express();
const path = require('path');