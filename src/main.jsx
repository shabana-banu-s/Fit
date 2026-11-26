import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import UserSetup from "./UserSetup.jsx";
import Calibration from "./Calibration.jsx";
import Dashboard from "./Dashboard.jsx";
import Workout from "./Workout.jsx";
import Progress from "./Progress.jsx";
import DietPlan from "./DietPlan.jsx";
import Leaderboard from "./Leaderboard.jsx";
import About from "./About.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/setup" element={<UserSetup />} />
        <Route path="/calibration" element={<Calibration />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/workout" element={<Workout />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/diet" element={<DietPlan />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);