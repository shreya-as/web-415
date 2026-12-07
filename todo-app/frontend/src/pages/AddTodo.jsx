import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Alert } from "react-bootstrap";
import { createTodo } from "../api";
import TodoForm from "../components/TodoForm";

function AddTodo() {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  async function handleSubmit(data) {
    console.log(data,"data")
    try {
      await createTodo(data);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      <h2 className="mb-3">Add Todo</h2>
      {error && <Alert variant="danger">{error}</Alert>}
      <TodoForm onSubmit={handleSubmit} submitText="Add" />
    </>
  );
}

export default AddTodo;
