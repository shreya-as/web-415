const BASE = "/api/todos";

async function request(url, options = {}) {
  console.log(url,"urlurl")
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Request failed");
  return json.data;
}

// list of todos
export const getTodos = () => request(BASE);

export const getTodo = async (id) => {
  const todos = await getTodos();
  const todo = todos.find((t) => t._id === id);
  if (!todo) throw new Error("Todo not found");
  return todo;
};

// create todo
export const createTodo = (data) =>
  request(BASE, { method: "POST", body: JSON.stringify(data) });

// update todo
export const updateTodo = (id, data) =>
  request(`${BASE}/${id}`, { method: "PUT", body: JSON.stringify(data) });

// delete todo
export const deleteTodo = (id) => request(`${BASE}/${id}`, { method: "DELETE" });
