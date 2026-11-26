
import React from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

function Progress() {
  const navigate = useNavigate();

  const workoutHistory = JSON.parse(
    localStorage.getItem("workoutHistory") || "[]"
  );

  const totalReps = workoutHistory.reduce(
    (total, item) => total + Number(item.reps || 0),
    0
  );

  return (
    <div className="workout-page">
      <div className="workout-container">

        <h1>My Progress</h1>
        <p>Track your fitness journey with KINETIQ.</p>

        <div className="rep-counter">
          <div>
            <h2>{workoutHistory.length}</h2>
            <p>Total Workouts</p>
          </div>

          <div>
            <h2>{totalReps}</h2>
            <p>Total Reps</p>
          </div>
        </div>

        <h2>Workout History</h2>

        {workoutHistory.length === 0 ? (
          <p>No workouts completed yet. Start your first workout!</p>
        ) : (
          workoutHistory.map((item, index) => (
            <div className="workout-complete" key={index}>
              <h3>Workout {workoutHistory.length - index}</h3>
              <p>Reps: {item.reps}</p>
              <p>Duration: {item.duration} seconds</p>
              <p>Date: {item.date}</p>
            </div>
          ))
        )}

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

export default Progress;
