// TODO: Build an errors array
const errors = [];
  // TODO: Validate username (string, length > 3)
if (typeof username !== "string" || username.length <= 3) {
  // TODO: Validate email (contains '@')
if (typeof email !== "string" || !email.includes("@")) {
  // TODO: Validate password (length >= 6)
if (typeof password !== "string" || password.length < 6) {
  // TODO: If errors exist, return 400 with { errors }
if (errors.length > 0) {
  // TODO: Otherwise return 201 with { message: 'User created successfully' }
});
  // TODO: Destructure username, email, and password from req.body
  const { username, email, password } = req.body;
    errors.push("Username must be a string with more than 3 characters");
}
    errors.push("Email must contain the @ symbol");
}
    errors.push("Password must be at least 6 characters long");
}
    return res.status(400).json({ errors });
}
return res.status(201).json({
    message: "User created successfully"
});
module.exports = app;