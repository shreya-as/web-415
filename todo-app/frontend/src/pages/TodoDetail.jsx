import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Alert, Badge, Button, Card } from "react-bootstrap";
import { deleteTodo, getTodo } from "../api";

function TodoDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [todo, setTodo] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getTodo(id)
      .then(setTodo)
      .catch((err) => setError(err.message));
  }, [id]);

  async function handleDelete() {
    if (!confirm("Delete this todo?")) return;
    try {
      await deleteTodo(id);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  if (error) return <Alert variant="danger">{error}</Alert>;
  if (!todo) return <p>Loading...</p>;

  return (
    <Card>
      <Card.Body>
        <Card.Title as="h3">{todo.title}</Card.Title>
        <Card.Text>{todo.description || "No description"}</Card.Text>
        <p>
          Status:{" "}
          <Badge bg={todo.completed ? "success" : "warning"}>
            {todo.completed ? "Completed" : "Pending"}
          </Badge>
        </p>
        <Button as={Link} to={`/todos/${id}/edit`} variant="secondary" className="me-2">
          Edit
        </Button>
        <Button variant="danger" className="me-2" onClick={handleDelete}>
          Delete
        </Button>
        <Button as={Link} to="/" variant="link">
          Back
        </Button>
      </Card.Body>
    </Card>
  );
}

export default TodoDetail;
