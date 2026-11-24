const express = require("express");
const morgan = require("morgan");
const movieRoutes = require("./routes/movie.routes");


// const notFound = require("./middleware/notFound");
// const errorHandler = require("./middleware/errorHandler");

// app.js builds and configures the Express app (but does not start it).
const app = express();

// ---------- Middleware ----------
app.use(express.json()); // parse JSON request bodies into req.body
app.use(morgan("dev")); // log every request: method, URL, status, time

// /api/movies
app.use("/api/movies", movieRoutes);




// // ---------- Error handling (must come after routes) ----------
// app.use(notFound); // 404 for unknown routes
// app.use(errorHandler); // central error handler

module.exports = app;
