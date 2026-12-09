// TODO: Register the body-parsing middleware here
app.use(express.json());
app.post('/users', (req, res) => {
  // TODO: Build an errors array
const errors = [];
  // TODO: Validate username (string, length > 3)
if (typeof username !== "string" || username.length <= 3) {
  // TODO: Validate email (contains '@')
  // TODO: Validate password (length >= 6)
  // TODO: If errors exist, return 400 with { errors }
  // TODO: Otherwise return 201 with { message: 'User created successfully' }
});
  // TODO: Destructure username, email, and password from req.body
  const { username, email, password } = req.body;
    errors.push("Username must be a string with more than 3 characters");
}
module.exports = app;