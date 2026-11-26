
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const userData = JSON.parse(
    localStorage.getItem("kinetiqUser") || "{}"
  );

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <p className="setup-label">KINETIQ DASHBOARD</p>

          <h1>
            Welcome, {userData.name || "User"} 👋
          </h1>

          <p className="setup-description">
            Your personalized fitness journey starts here.
          </p>
        </div>
      </div>

      <div className="dashboard-grid">

        <div className="dashboard-card">
          <span>🎯</span>
          <h2>Today's Workout</h2>
          <p>
            Start your personalized workout and track your
            movement in real time.
          </p>
          <button
            className="dashboard-button"
            onClick={() => navigate("/workout")}
          >
            Start Workout
          </button>
        </div>

        <div className="dashboard-card">
          <span>📊</span>
          <h2>Progress</h2>
          <p>
            View your workout history and fitness progress.
          </p>
          <button
            className="dashboard-button"
            onClick={() => navigate("/progress")}
          >
            View Progress
          </button>
        </div>

        <div className="dashboard-card">
          <span>🥗</span>
          <h2>Diet Plan</h2>
          <p>
            Explore your daily meal suggestions and healthy food choices.
          </p>
          <button
            className="dashboard-button"
            onClick={() => navigate("/diet")}
          >
            View Diet Plan
          </button>
        </div>

        <div className="dashboard-card">
          <span>🏆</span>
          <h2>Leaderboard</h2>
          <p>
            Check your ranking and stay motivated.
          </p>
          <button
            className="dashboard-button"
            onClick={() => navigate("/leaderboard")}
          >
            View Leaderboard
          </button>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
