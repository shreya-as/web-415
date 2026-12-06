const todoService = require("../services/todo.service");

// The controller handles HTTP only (reading the request, sending the response).
// Database work happens in the service.
// Express 5 passes errors thrown in async handlers to the error middleware
// in app.js, so these handlers do not need try/catch.

function notFound(res) {
  return res.status(404).json({ success: false, message: "Todo not found" });
}

// GET /api/todos
async function getAllTodos(req, res) {
  const todos = await todoService.getAllTodos();
  res.status(200).json({ success: true, count: todos.length, data: todos });
}

// POST /api/todos
async function createTodo(req, res) {
  const todo = await todoService.createTodo(req.body);
  res.status(201).json({
    success: true,
    message: "Todo created successfully",
    data: todo,
  });
}

// PUT /api/todos/:id
async function updateTodo(req, res) {
  const todo = await todoService.updateTodo(req.params.id, req.body);
  if (!todo) return notFound(res);
  res.status(200).json({
    success: true,
    message: "Todo updated successfully",
    data: todo,
  });
}

// DELETE /api/todos/:id
async function deleteTodo(req, res) {
  const todo = await todoService.deleteTodo(req.params.id);
  if (!todo) return notFound(res);
  res.status(200).json({
    success: true,
    message: "Todo deleted successfully",
    data: todo,
  });
}

module.exports = {
  getAllTodos,
  createTodo,
  updateTodo,
  deleteTodo,
};
