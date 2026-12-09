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
    return res.status(200).json({ title, content });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to read note' });
  }
});
module.exports = { app, NOTES_DIR };