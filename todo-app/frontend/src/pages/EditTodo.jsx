import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Alert } from "react-bootstrap";
import { getTodo, updateTodo } from "../api";
import TodoForm from "../components/TodoForm";

function EditTodo() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [todo, setTodo] = useState(null);
  const [error, setError] = useState("");
  console.log(todo, "todo todotodotodo");
  useEffect(() => {
    getTodo(id)
      .then(setTodo)
      .catch((err) => setError(err.message));
  }, [id]);

  async function handleSubmit(data) {
    try {
      await updateTodo(id, data);
      navigate(`/todos/${id}`);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      <h2 className="mb-3">Edit Todo</h2>
      {error && <Alert variant="danger">{error}</Alert>}
      {todo && (
        <TodoForm initial={todo} onSubmit={handleSubmit} submitText="Update" />
      )}
    </>
  );
}

export default EditTodo;
