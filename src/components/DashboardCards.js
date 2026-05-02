import React from "react";

function DashboardCards({ xp, streak, tasks }) {
  return (
    <div className="cards">
      <div className="card glow-purple">
        <h3>⚡ XP</h3>
        <p>{xp}</p>
      </div>

      <div className="card glow-orange">
        <h3>🔥 Streak</h3>
        <p>{streak}</p>
      </div>

      <div className="card glow-green">
        <h3>✅ Tasks</h3>
        <p>{tasks.length}</p>
      </div>

      <div className="card glow-blue">
        <h3>🏆 Level</h3>
        <p>{Math.floor(xp / 100) + 1}</p>
      </div>
    </div>
  );
}

export default DashboardCards;
