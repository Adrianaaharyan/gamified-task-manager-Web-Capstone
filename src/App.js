import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import DashboardCards from "./components/DashboardCards";
import TaskList from "./components/TaskList";
import TaskInput from "./components/TaskInput";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [filter, setFilter] = useState("all");

  const level = Math.floor(xp / 100) + 1;

  const addTask = (text, category) => {
    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text,
        category,
        completed: false,
      },
    ]);
  };

  const completeTask = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: true } : t)));
    setXp((prev) => prev + 10);
    setStreak((prev) => prev + 1);
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  return (
    <div className="layout">
      <Sidebar level={level} xp={xp} />

      <div className="main">
        <h1 className="title">Dashboard</h1>

        <DashboardCards xp={xp} streak={streak} tasks={tasks} />

        <TaskInput addTask={addTask} />

        <div className="tabs">
          <button onClick={() => setFilter("all")}>All</button>
          <button onClick={() => setFilter("pending")}>Pending</button>
          <button onClick={() => setFilter("completed")}>Completed</button>
        </div>

        <TaskList tasks={filteredTasks} completeTask={completeTask} />
      </div>
    </div>
  );
}

export default App;
