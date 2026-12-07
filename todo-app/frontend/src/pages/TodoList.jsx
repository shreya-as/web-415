import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Alert, Button, ListGroup } from "react-bootstrap";
import { deleteTodo, getTodos } from "../api";
import SearchBar from "../components/SearchBar";

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState("");
  console.log(search,"search user type")
  const [error, setError] = useState("");

  // hook 
  useEffect(() => {
    // fetch todo api 
    getTodos()
      .then((data)=>setTodos(data))
      .catch((err) => setError(err.message));
      // dependency array 
  }, []);

console.log(todos,"todos from api ")

  async function handleDelete(id) {
    console.log(id,"idididid")
    if (!confirm("Delete this todo?")) return;
    try {
      await deleteTodo(id);
      setTodos(todos.filter((t) => t._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  // array return array 
  const filtered = todos.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );
  console.log(filtered.length,"filtered")

  return (
    <>
      <h2 className="mb-3">Todos</h2>
      <SearchBar value={search} setSearch={setSearch} />
      {error && <Alert variant="danger">{error}</Alert>}

      {/* conditional rendering */}
      {filtered.length === 0 ? (
        <p>No todos found.</p>
      ) : (
        <ListGroup>
          {filtered.map((todo) => (
            <ListGroup.Item
              key={todo._id}
              className="d-flex justify-content-between align-items-center"
            >
              <Link
                to={`/todos/${todo._id}`}
                className={todo.completed ? "text-decoration-line-through" : ""}
              >
                {todo.title}
              </Link>
              <div>
                <Button
                  as={Link}
                  to={`/todos/${todo._id}/edit`}
                  size="sm"
                  variant="secondary"
                  className="me-2"
                >
                  Edit
                </Button>
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => handleDelete(todo._id)}
                >
                  Delete
                </Button>
              </div>
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}
    </>
  );
}

export default TodoList;
