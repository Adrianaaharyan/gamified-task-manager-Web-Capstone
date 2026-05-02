import React from "react";

function Sidebar({ level, xp }) {
  return (
    <div className="sidebar">
      <h2>⚡ LevelUp</h2>

      <ul>
        <li className="active">🏠 Dashboard</li>
        <li>📋 Tasks</li>
        <li>🏆 Achievements</li>
      </ul>

      <div className="profile-card">
        <p>Level {level}</p>
        <div className="xp-bar">
          <div style={{ width: `${xp % 100}%` }}></div>
        </div>
        <p>{xp % 100}/100 XP</p>
      </div>
    </div>
  );
}

export default Sidebar;
