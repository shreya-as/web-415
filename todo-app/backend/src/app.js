const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const todoRoutes = require("./routes/todo.routes");

// app.js builds and configures the Express app (but does not start it).
const app = express();

// Allow the React frontend to call this API from another origin.
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));

app.use(express.json()); // parse JSON request bodies into req.body
app.use(morgan("dev")); // log every request

// /api/todos
app.use("/api/todos", todoRoutes);


module.exports = app;
