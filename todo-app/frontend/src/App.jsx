import { Link, Route, Routes } from "react-router-dom";
import { Button, Container, Navbar } from "react-bootstrap";
import TodoList from "./pages/TodoList";
import TodoDetail from "./pages/TodoDetail";
import AddTodo from "./pages/AddTodo";
import EditTodo from "./pages/EditTodo";

function App() {
  return (
    <>
      <Navbar bg="dark" data-bs-theme="dark" className="mb-4">
        <Container>
          <Navbar.Brand as={Link} to="/">
            Todo App
          </Navbar.Brand>
          <Button as={Link} to="/todos/new" variant="primary">
            Add Todo
          </Button>
        </Container>
      </Navbar>
      <Container>
        <Routes>
          <Route path="/" element={<TodoList />} />    
          <Route path="/todos/new" element={<AddTodo />} />
          <Route path="/todos/:id" element={<TodoDetail />} />
          <Route path="/todos/:id/edit" element={<EditTodo />} />
          <Route path="*" element={<p>Page not found</p>} />
        </Routes>
      </Container>
    </>
  );
}

export default App;
