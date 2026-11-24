const app = require("./app");

// Use the PORT environment variable if set, otherwise 4000
const PORT = process.env.PORT || 4000;

// server.js only starts the HTTP server. Keeping this separate from app.js
// makes the app easier to test and reason about.
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
