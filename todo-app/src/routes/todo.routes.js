const express = require("express");
const todoController = require("../controllers/todo.controller");

// Mounted at /api/todos in app.js
const router = express.Router();

router.get("/", todoController.getAllTodos); // list todos
router.post("/", todoController.createTodo); // create
router.put("/:id", todoController.updateTodo); // edit
router.delete("/:id", todoController.deleteTodo); // delete

module.exports = router;
