import { useState } from "react";
import { useNavigate } from "react-router-dom";
function UserSetup() {
    
  const [name, setName] = useState("");
  const [goal, setGoal] = useState("");
  const [level, setLevel] = useState("");
  const navigate = useNavigate();
  const handleSubmit = (event) => {
    event.preventDefault();

    if (!name || !goal || !level) {
      alert("Please complete all setup details.");
      return;
    }

    const userData = {
      name,
      goal,
      level,
      userId: "KINETIQ-" + Date.now(),
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "kinetiqUser",
      JSON.stringify(userData)
    );

    alert("Profile created successfully!");

navigate("/calibration");
  };

  return (
    <div className="setup-page">
      <div className="setup-box">
        <p className="setup-label">WELCOME TO KINETIQ</p>

        <h1>Let's personalize your fitness journey.</h1>

        <p className="setup-description">
          Tell KINETIQ a few basic details so your workouts
          can be adapted to your goals and fitness level.
        </p>

        <form onSubmit={handleSubmit} className="setup-form">
          <label>Your Name</label>

          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />

          <label>Fitness Goal</label>

          <select
            value={goal}
            onChange={(event) => setGoal(event.target.value)}
          >
            <option value="">Select your goal</option>
            <option value="weight-loss">Weight Loss</option>
            <option value="muscle-gain">Muscle Gain</option>
            <option value="strength">Build Strength</option>
            <option value="general-fitness">General Fitness</option>
          </select>

          <label>Fitness Level</label>

          <select
            value={level}
            onChange={(event) => setLevel(event.target.value)}
          >
            <option value="">Select your level</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>

          <button type="submit" className="setup-button">
            Continue to Calibration
          </button>
        </form>
      </div>
    </div>
  );
}

export default UserSetup;