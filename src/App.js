import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() !== "") {
      setTasks([...tasks, { text: task, completed: false }]);
      setTask("");
    }
  };

  const toggleTask = (index) => {
    const updatedTasks = tasks.map((t, i) =>
      i === index ? { ...t, completed: !t.completed } : t
    );
    setTasks(updatedTasks);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="app">
      <h1>📝 To-Do List</h1>

      <div className="input-area">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Add a new task..."
        />
        <button onClick={addTask}>Add</button>
      </div>

      <ul>
        {tasks.map((t, i) => (
          <li key={i}>
            <label className="task">
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => toggleTask(i)}
              />
              <span className={t.completed ? "completed" : ""}>{t.text}</span>
            </label>
            <button onClick={() => deleteTask(i)} className="delete-btn">
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
