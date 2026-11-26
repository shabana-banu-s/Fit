
import React from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

function App() {
  const navigate = useNavigate();

  return (
    <div className="app-container">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo" onClick={() => navigate("/")}>
          KINETIQ<span>.</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="/about">About</a>
        </div>

        <button
          className="primary-button"
          onClick={() => navigate("/setup")}
        >
          Get Started
        </button>
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="hero-section">
        <div className="hero-content">
          <p className="section-label">YOUR AI FITNESS COMPANION</p>

          <h1>
            Train Smarter.
            <br />
            Move <span>Better.</span>
          </h1>

          <p className="hero-description">
            Your personal AI fitness companion.
            Track workouts, improve your movements,
            and build a healthier lifestyle with KINETIQ.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-button"
              onClick={() => navigate("/setup")}
            >
              Get Started
            </button>

            <button
              className="secondary-button"
              onClick={() =>
                document.getElementById("features").scrollIntoView({
                  behavior: "smooth"
                })
              }
            >
              Explore Features
            </button>
          </div>
        </div>

        <div className="hero-image">
          <div className="hero-image-card">
            <div className="hero-icon">🏋️</div>
            <h3>Smart Fitness</h3>
            <p>Move better. Feel stronger.</p>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="features-section">
        <p className="section-label">WHAT WE OFFER</p>

        <h2>Everything you need to stay fit.</h2>

        <p className="section-description">
          Smart tools to support your fitness journey.
        </p>

        <div className="features-grid">

          <div className="feature-card">
            <div className="feature-icon">📷</div>
            <h3>AI Workout Coach</h3>
            <p>
              Track your exercise movements and count
              repetitions using camera-based pose detection.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Progress Tracking</h3>
            <p>
              Monitor your completed workouts, repetitions,
              and workout history.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🥗</div>
            <h3>Diet Plan</h3>
            <p>
              Explore simple meal suggestions to support
              your daily fitness routine.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🏆</div>
            <h3>Leaderboard</h3>
            <p>
              View sample fitness rankings and stay
              motivated throughout your journey.
            </p>
          </div>

        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="about-section">
        <p className="section-label">ABOUT KINETIQ</p>

        <h2>
          A fitness coach designed
          <br />
          around your movement.
        </h2>

        <p>
          KINETIQ combines AI-based movement analysis,
          workout tracking, meal suggestions, and progress
          monitoring to create a smarter fitness experience.
        </p>

        <button
          className="primary-button"
          onClick={() => navigate("/about")}
        >
          Learn More
        </button>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="logo">
          KINETIQ<span>.</span>
        </div>

        <p>Train Smarter. Move Better.</p>

        <p className="footer-copy">
          © 2026 KINETIQ. All rights reserved.
        </p>
      </footer>

    </div>
  );
}

export default App;
