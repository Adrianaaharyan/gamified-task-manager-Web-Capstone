import React from "react";

function TaskList({ tasks, completeTask }) {
  return (
    <div className="task-container">
      {tasks.map((task) => (
        <div
          className={`task-card glass ${task.category.toLowerCase()}`}
          key={task.id}
        >
          <div>
            <p>{task.text}</p>
            <span className="tag">{task.category}</span>
          </div>

          {!task.completed && (
            <button onClick={() => completeTask(task.id)}>+10 XP</button>
          )}
        </div>
      ))}
    </div>
  );
}

export default TaskList;
