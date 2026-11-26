import { useNavigate } from "react-router-dom";

function Calibration() {
  const navigate = useNavigate();

  return (
    <div className="setup-page">
      <div className="setup-box">
        <p className="setup-label">KINETIQ CALIBRATION</p>

        <h1>Let's learn your movement.</h1>

        <p className="setup-description">
          Calibration helps KINETIQ understand your natural
          movement range so future exercise analysis can be
          personalized to you.
        </p>

        <div className="setup-form">
          <button
            className="setup-button"
            onClick={() => navigate("/dashboard")}
          >
            Start Calibration
          </button>
        </div>
      </div>
    </div>
  );
}

export default Calibration;