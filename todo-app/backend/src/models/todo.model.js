const mongoose = require("mongoose");

// Schema = the shape of a Todo document stored in MongoDB
const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true } // adds createdAt and updatedAt automatically
);

// Registers a model named Todo.
module.exports = mongoose.model("Todo", todoSchema);
