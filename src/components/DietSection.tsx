import React, { useState, useMemo } from "react";
import { Meal } from "../types";

interface DietSectionProps {
  meals: Meal[];
  onOpenDietPlan: () => void;
  onSelectMeal: (meal: Meal) => void;
}

const GOALS = [
  "All Meals",
  "Muscle Gain",
  "Fat Loss",
  "Maintenance",
  "High Protein",
  "Indian-Friendly"
] as const;

export const DietSection: React.FC<DietSectionProps> = ({
  meals,
  onOpenDietPlan,
  onSelectMeal
}) => {
  const [selectedGoal, setSelectedGoal] = useState<string>("All Meals");

  // Derived state calculated during render with useMemo
  const filteredMeals = useMemo(() => {
    if (selectedGoal === "All Meals") return meals;
    return meals.filter((m) => m.category === selectedGoal);
  }, [meals, selectedGoal]);

  return (
    <section id="diet" className="section-block dark-panel-section">
      <div className="section-container">
        {/* Header */}
        <div className="section-header-row">
          <div>
            <span className="section-eyebrow">02 / SCIENTIFIC FUELING</span>
            <h2 className="section-heading">
              EAT FOR <span className="accent-highlight">YOUR GOAL</span>
            </h2>
          </div>
          <div className="header-right-action">
            <p className="section-subtitle">
              High-protein, cost-effective nutrition tailored for university budgets and
              mess/hostel cooking with authentic Indian-friendly macro profiles.
            </p>
            <button
              type="button"
              className="cta-btn primary-btn"
              onClick={onOpenDietPlan}
            >
              GET YOUR DIET PLAN ?
            </button>
          </div>
        </div>

        {/* Goal Selector Buttons */}
        <div className="goal-tabs-container">
          {GOALS.map((goal) => (
            <button
              key={goal}
              type="button"
              className={`goal-tab-btn ${selectedGoal === goal ? "active" : ""}`}
              onClick={() => setSelectedGoal(goal)}
            >
              {goal}
            </button>
          ))}
        </div>

        {/* Meal Cards Grid */}
        <div className="meal-card-grid">
          {filteredMeals.map((meal) => (
            <article key={meal.id} className="meal-card">
              <div className="meal-card-media">
                <img
                  src={meal.image}
                  alt={meal.name}
                  loading="lazy"
                  className="meal-card-img"
                />
                <span className="pill-badge meal-badge">{meal.category}</span>
              </div>

              <div className="meal-card-body">
                <h3 className="meal-name">{meal.name}</h3>
                <p className="meal-desc">{meal.description}</p>

                {/* Macro Breakdown Bar */}
                <div className="macro-bar-grid">
                  <div className="macro-item">
                    <span className="macro-value">{meal.calories}</span>
                    <span className="macro-label">KCAL</span>
                  </div>
                  <div className="macro-item accent-macro">
                    <span className="macro-value">{meal.protein}g</span>
                    <span className="macro-label">PROTEIN</span>
                  </div>
                  <div className="macro-item">
                    <span className="macro-value">{meal.carbs}g</span>
                    <span className="macro-label">CARBS</span>
                  </div>
                  <div className="macro-item">
                    <span className="macro-value">{meal.fats}g</span>
                    <span className="macro-label">FATS</span>
                  </div>
                </div>

                <div className="meal-card-footer">
                  <button
                    type="button"
                    className="meal-recipe-btn"
                    onClick={() => onSelectMeal(meal)}
                  >
                    VIEW INGREDIENTS ?
                  </button>
                  <button
                    type="button"
                    className="cta-btn secondary-btn small-btn"
                    onClick={onOpenDietPlan}
                  >
                    CALCULATE MACROS
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
