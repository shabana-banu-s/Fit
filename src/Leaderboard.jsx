
import React from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

function Leaderboard() {
  const navigate = useNavigate();

  const players = [
    { name: "Alex", points: 950 },
    { name: "Sarah", points: 850 },
    { name: "You", points: 750 },
    { name: "John", points: 650 },
    { name: "Priya", points: 550 }
  ];

  return (
    <div className="workout-page">
      <div className="workout-container">

        <h1>🏆 Leaderboard</h1>
        <p>Stay active. Earn points. Reach the top!</p>

        {players.map((player, index) => (
          <div className="workout-complete" key={index}>
            <h2>#{index + 1} {player.name}</h2>
            <p>{player.points} Points</p>
          </div>
        ))}

        <button
          className="dashboard-button"
          onClick={() => navigate("/dashboard")}
        >
          Back to Dashboard
        </button>

      </div>
    </div>
  );
}

export default Leaderboard;
