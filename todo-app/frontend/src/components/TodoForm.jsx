import { useState } from "react";
import { Button, Form } from "react-bootstrap";

function TodoForm({ initial = {}, onSubmit, submitText }) {
  console.log(initial,"initial")
  const [title, setTitle] = useState(initial.title || "");
  const [description, setDescription] = useState(initial.description || "");
  const [completed, setCompleted] = useState(initial.completed || false);

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit({ title, description, completed });
  }

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3" controlId="title">
        <Form.Label>Title</Form.Label>
        <Form.Control
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </Form.Group>
      <Form.Group className="mb-3" controlId="description">
        <Form.Label>Description</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </Form.Group>
      <Form.Check
        type="checkbox"
        id="completed"
        label="Completed"
        className="mb-3"
        checked={completed}
        onChange={(e) => setCompleted(e.target.checked)}
      />
      <Button type="submit" variant="primary">
        {submitText}
      </Button>
    </Form>
  );
}

export default TodoForm;
