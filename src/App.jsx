import { useState } from "react";
const todo = [{ id: 1, text: "Reading Newspaper", completed: false }];

const App = () => {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState(todo);

  const handleAddTodo = () => {
    if (input.trim() === "") return;
    const newTodo = {
      id: new Date(),
      text: input,
      completed: false,
    };
    setTodos((prev) => [...prev, newTodo]);
    setInput("");
  };

  const handleDeleteTodo = (id) => {
    setTodos((todo) => todo.filter((td) => td.id !== id));
  };

  const handleUpdateTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div className="container">
      <div className="todo-input">
        <form onSubmit={(e) => e.preventDefault()}>
          <input
            type="text"
            placeholder="Enter todo"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button onClick={handleAddTodo}>Add</button>
        </form>
      </div>
      <div className="todo-list">
        {todos.map((td) => (
          <div key={td.id} className="todos">
            <input
              type="checkbox"
              checked={td.completed}
              onChange={() => handleUpdateTodo(td.id)}
            />
            <p className={`${td.completed ? "txt" : ""}`}>{td.text}</p>
            <button onClick={() => handleDeleteTodo(td.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
