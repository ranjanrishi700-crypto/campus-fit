import React, { useState } from "react";

interface DietCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPlanGenerated: (summary: string) => void;
}

export const DietCalculatorModal: React.FC<DietCalculatorModalProps> = ({
  isOpen,
  onClose,
  onPlanGenerated
}) => {
  const [weight, setWeight] = useState<number>(68);
  const [goal, setGoal] = useState<"gain" | "loss" | "maintain">("gain");
  const [activity, setActivity] = useState<"moderate" | "intense">("moderate");

  if (!isOpen) return null;

  // Real-time calculations derived during render
  const baseMultiplier = goal === "gain" ? 36 : goal === "loss" ? 26 : 30;
  const activityBonus = activity === "intense" ? 200 : 0;
  const dailyCalories = Math.round(weight * baseMultiplier + activityBonus);
  const proteinGrams = Math.round(weight * (goal === "gain" ? 2.0 : 1.8));
  const fatGrams = Math.round((dailyCalories * 0.25) / 9);
  const carbGrams = Math.round((dailyCalories - (proteinGrams * 4 + fatGrams * 9)) / 4);

  const handleSave = () => {
    onPlanGenerated(
      `Custom Macro Plan Saved: ${dailyCalories} kcal / ${proteinGrams}g Protein / ${carbGrams}g Carbs / ${fatGrams}g Fats!`
    );
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="diet-modal-title">
      <div className="modal-window" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-header-left">
            <span className="pill-badge accent-badge">CAMPUS MACRO ENGINE</span>
            <h2 id="diet-modal-title" className="modal-title">Personalized Diet & Macro Calculator</h2>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            ?
          </button>
        </div>

        <div className="modal-content-body">
          <p className="modal-sub">
            Calculate your exact daily caloric and macronutrient targets based on your current body weight and athletic ambition.
          </p>

          <div className="calc-inputs-grid">
            <div className="form-group">
              <label className="form-label" htmlFor="calc-weight">Body Weight (kg)</label>
              <input
                id="calc-weight"
                type="number"
                min="40"
                max="150"
                className="gym-input"
                value={weight}
                onChange={(e) => setWeight(Math.max(40, Number(e.target.value) || 0))}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="calc-goal">Primary Goal</label>
              <select
                id="calc-goal"
                className="gym-select"
                value={goal}
                onChange={(e) => setGoal(e.target.value as any)}
              >
                <option value="gain">Muscle Gain & Hypertrophy (+300 kcal)</option>
                <option value="loss">Fat Loss & Definition (-400 kcal)</option>
                <option value="maintain">Body Recomposition / Maintenance</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="calc-activity">Training Volume</label>
              <select
                id="calc-activity"
                className="gym-select"
                value={activity}
                onChange={(e) => setActivity(e.target.value as any)}
              >
                <option value="moderate">3-4 Sessions / Week (Moderate)</option>
                <option value="intense">5-6 Sessions / Week (High Intensity)</option>
              </select>
            </div>
          </div>

          {/* Real-time Target Display */}
          <div className="macro-results-box">
            <div className="results-total-cal">
              <span className="cal-num">{dailyCalories}</span>
              <span className="cal-sub">DAILY TARGET KCAL</span>
            </div>

            <div className="results-macros-grid">
              <div className="res-macro protein-macro">
                <span className="res-gram">{proteinGrams}g</span>
                <span className="res-name">PROTEIN (4 kcal/g)</span>
              </div>
              <div className="res-macro carbs-macro">
                <span className="res-gram">{carbGrams}g</span>
                <span className="res-name">CARBS (4 kcal/g)</span>
              </div>
              <div className="res-macro fats-macro">
                <span className="res-gram">{fatGrams}g</span>
                <span className="res-name">FATS (9 kcal/g)</span>
              </div>
            </div>
          </div>

          <div className="student-diet-tip">
            <strong>Campus Mess Tip:</strong> Hit {proteinGrams}g protein easily with 200g low-fat paneer, 4 whole eggs, 1 scoop whey, and double dal with meals.
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="cta-btn secondary-btn" onClick={onClose}>
            CANCEL
          </button>
          <button type="button" className="cta-btn primary-btn" onClick={handleSave}>
            SAVE & APPLY TARGETS ?
          </button>
        </div>
      </div>
    </div>
  );
};
