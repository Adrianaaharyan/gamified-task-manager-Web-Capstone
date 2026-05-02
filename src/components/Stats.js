import React from "react";

function Stats({ xp, streak, level }) {
  const progress = xp % 100;

  return (
    <div className="stats">
      <h3>🏆 Level {level}</h3>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>

      <p>{progress}/100 XP</p>

      <h3>🔥 Streak: {streak}</h3>
    </div>
  );
}
export default Stats;
