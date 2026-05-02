import React, { useState } from "react";

function TaskInput({ addTask }) {
  const [text, setText] = useState("");
  const [category, setCategory] = useState("Study");

  const handleAdd = () => {
    if (!text) return;
    addTask(text, category);
    setText("");
  };

  return (
    <div className="input-box glass">
      <input
        placeholder="Add a task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <select onChange={(e) => setCategory(e.target.value)}>
        <option>Study</option>
        <option>Work</option>
        <option>Personal</option>
      </select>

      <button onClick={handleAdd}>+ Add</button>
    </div>
  );
}

export default TaskInput;
