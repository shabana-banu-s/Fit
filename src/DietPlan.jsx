
import React from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

function DietPlan() {
  const navigate = useNavigate();

  const meals = [
    {
      time: "Breakfast",
      food: "Idli + Sambar + Banana",
      icon: "🌅"
    },
    {
      time: "Mid-Morning",
      food: "Apple + Almonds",
      icon: "🍎"
    },
    {
      time: "Lunch",
      food: "Rice + Dal + Vegetables + Curd",
      icon: "🍱"
    },
    {
      time: "Evening Snack",
      food: "Sundal + Buttermilk",
      icon: "🥜"
    },
    {
      time: "Dinner",
      food: "Chapati + Vegetable Curry",
      icon: "🌙"
    }
  ];

  return (
    <div className="workout-page">
      <div className="workout-container">

        <h1>My Diet Plan 🥗</h1>
        <p>Eat healthy. Stay strong. Move better.</p>

        {meals.map((meal, index) => (
          <div className="workout-complete" key={index}>
            <h2>{meal.icon} {meal.time}</h2>
            <p>{meal.food}</p>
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

export default DietPlan;
