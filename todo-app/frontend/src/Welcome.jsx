import { useEffect, useState } from "react";

function Welcome(props) {
  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch todos once when the page loads
  useEffect(() => {
    fetch("/api/todos")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load todos");
        return res.json();
      })
      .then((json) => setTodos(json.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // Filter by title (case-insensitive)
  const filteredTodos = todos.filter((todo) =>
    todo.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Hello welcome {props.firstName}</h2>
      <input
        type="text"
        placeholder="Search by title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && (
        <ul>
          {filteredTodos.length === 0 && <li>No todos found</li>}
          {filteredTodos.map((todo) => (
            <li key={todo._id}>
              <strong
                style={{ textDecoration: todo.completed ? "line-through" : "none" }}
              >
                {todo.title}
              </strong>
              {todo.description && <span> - {todo.description}</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
export default Welcome;
