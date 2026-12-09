const Todo = require("../models/todo.model");

// Only these fields can be set by the client.
const ALLOWED_FIELDS = ["title", "description", "completed"];

// Copy only the allowed fields from the request body.
function pickAllowed(data = {}) {
  const result = {};
  for (const field of ALLOWED_FIELDS) {
    if (data[field] !== undefined) result[field] = data[field];
  }
  return result;
}

// Previous version: partial, case-insensitive search with find + $regex.
// function getAllTodos(title) {
//   const filter = title ? { title: { $regex: title, $options: "i" } } : {};
//   return Todo.find(filter).sort({ createdAt: -1 });
// }

// Escape regex special characters so user input is matched literally
// (e.g. "a.b" matches "a.b", not "axb") and cannot build a slow pattern.
function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Current version: partial, case-insensitive title match with an
// aggregation pipeline ($match + $sort).
function getAllTodos(title) {
  const pipeline = [];

  const search = title ? String(title).trim() : "";
  if (search) {
    pipeline.push({
      $match: { title: { $regex: escapeRegex(search), $options: "i" } },
    });
  }

  // $sort stage: newest todos first.
  pipeline.push({ $sort: { createdAt: -1 } });

  return Todo.aggregate(pipeline);
}

// Return one todo, or null if it does not exist.
function getTodoById(id) {
  return Todo.findById(id);
}

// Create a todo. Throws a ValidationError if the title is missing.
function createTodo(data) {
  return Todo.create(data);
}

// Update a todo. Returns the updated document, or null if it does not exist.
function updateTodo(id, data) {
  return Todo.findByIdAndUpdate(id, pickAllowed(data), {
    new: true, // return the updated document
    runValidators: true, // apply schema rules on update too
  });
}

// Delete a todo. Returns the deleted document, or null if it does not exist.
function deleteTodo(id) {
  return Todo.findByIdAndDelete(id);
}

module.exports = {
  createTodo,
  getAllTodos,
  getTodoById,
  updateTodo,
  deleteTodo,
};
