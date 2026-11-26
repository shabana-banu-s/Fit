
import { useNavigate } from "react-router-dom";
import "./App.css";

function About() {
  const navigate = useNavigate();

  return (
    <div className="workout-page">
      <div className="workout-container">

        <p className="setup-label">ABOUT KINETIQ</p>

        <h1>Train Smarter. Move Better.</h1>

        <p className="setup-description">
          KINETIQ is an AI-powered fitness platform that helps
          users improve their workouts through camera-based
          pose detection and real-time feedback.
        </p>

        <div className="workout-complete">
          <h2>🎯 Our Mission</h2>
          <p>
            To make fitness training smarter, easier and more
            accessible through AI technology.
          </p>
        </div>

        <div className="workout-complete">
          <h2>🤖 AI Pose Detection</h2>
          <p>
            Uses your camera to detect body movements and
            help track exercise repetitions.
          </p>
        </div>

        <div className="workout-complete">
          <h2>📊 Progress Tracking</h2>
          <p>
            Save workout history and monitor your fitness
            activity over time.
          </p>
        </div>

        <div className="workout-complete">
          <h2>🥗 Healthy Lifestyle</h2>
          <p>
            Explore simple meal suggestions and stay motivated
            on your fitness journey.
          </p>
        </div>

        <button
          className="setup-button"
          onClick={() => navigate("/dashboard")}
        >
          Back to Dashboard
        </button>

      </div>
    </div>
  );
}

export default About;
