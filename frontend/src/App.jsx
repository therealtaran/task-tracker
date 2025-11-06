import { useState, useEffect } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  const backend = "http://localhost:5174";

  // Fetch tasks
  const fetchTasks = async () => {
    const res = await fetch(`${backend}/tasks`);
    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => { fetchTasks(); }, []);

  // Add task
  const addTask = async () => {
    if (!newTask) return;
    await fetch(`${backend}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTask }),
    });
    setNewTask("");
    fetchTasks();
  };

  // Toggle complete
  const toggleComplete = async (id, completed) => {
    await fetch(`${backend}/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !completed }),
    });
    fetchTasks();
  };

  // Delete task
  const deleteTask = async (id) => {
    await fetch(`${backend}/tasks/${id}`, { method: "DELETE" });
    fetchTasks();
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Task Tracker</h1>
      <div style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          value={newTask}
          onChange={e => setNewTask(e.target.value)}
          placeholder="New task"
          style={{ marginRight: "0.5rem" }}
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      <ul>
        {tasks.length === 0 && <li>No tasks yet</li>}
        {tasks.map(task => (
          <li key={task.id}>
            <span
              onClick={() => toggleComplete(task.id, task.completed)}
              style={{ cursor: "pointer", textDecoration: task.completed ? "line-through" : "none" }}
            >
              {task.title} {task.completed ? "✅" : "❌"}
            </span>
            <button onClick={() => deleteTask(task.id)} style={{ marginLeft: "0.5rem" }}>🗑</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
