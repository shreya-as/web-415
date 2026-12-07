require("dotenv").config(); // load variables from .env into process.env
const app = require("./app");
const connectDB = require("./db");

const PORT = process.env.PORT || 5000;

// Connect to MongoDB first, then start listening for requests.
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Todo app running on http://localhost:${PORT}`);
  });
});
