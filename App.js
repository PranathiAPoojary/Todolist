import React, { useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [view, setView] = useState("all"); // all | completed | pending

  const addTodo = () => {
    if (!text.trim()) return;
    setTodos([
      ...todos,
      {
        id: Date.now(),
        text,
        completed: false,
        color: pastelColors[Math.floor(Math.random() * pastelColors.length)],
      },
    ]);
    setText("");
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const completedCount = todos.filter(t => t.completed).length;
  const pendingCount = todos.length - completedCount;

  const visibleTodos = todos.filter(todo => {
    if (view === "completed") return todo.completed;
    if (view === "pending") return !todo.completed;
    return true;
  });

  return (
    <div className="app-bg">
      <span className="floating top-left">🌸</span>
      <span className="floating top-right">✨</span>
      <span className="floating bottom-left">💖</span>

      <div className="card">
        <h1 className="title">✨ My Cute Todo ✨</h1>

        {/* Input */}
        <div className="input-row">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="What's your plan today? 💭"
          />
          <button onClick={addTodo}>Add 💕</button>
        </div>

        {/* Todo List */}
        {visibleTodos.length === 0 ? (
          <p className="empty">No tasks here 🌷</p>
        ) : (
          <ul>
            {visibleTodos.map(todo => (
              <li
                key={todo.id}
                style={{ background: todo.color }}
                className={todo.completed ? "done-card" : ""}
              >
                <label className="todo-text">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                  />
                  <span className={todo.completed ? "done" : ""}>
                    {todo.text}
                  </span>
                </label>

                <button
                  className="delete"
                  onClick={() => deleteTodo(todo.id)}
                >
                  ✖
                </button>
              </li>
            ))}
          </ul>
        )}

        {/* Buttons BELOW */}
        <div className="status-buttons">
          <button
            className={view === "completed" ? "active" : ""}
            onClick={() => setView(view === "completed" ? "all" : "completed")}
          >
            ✅ Completed ({completedCount})
          </button>

          <button
            className={view === "pending" ? "active" : ""}
            onClick={() => setView(view === "pending" ? "all" : "pending")}
          >
            ⏳ Pending ({pendingCount})
          </button>
        </div>
      </div>
    </div>
  );
}

const pastelColors = [
  "#ffd6e8",
  "#e7d6ff",
  "#d6f0ff",
  "#fff3d6",
  "#d6ffe6",
];

export default App;
