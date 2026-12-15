import React from "react";
import { Exercise } from "../types";

interface ExerciseModalProps {
  exercise: Exercise | null;
  onClose: () => void;
  onAddToWorkout: (exercise: Exercise) => void;
}

export const ExerciseModal: React.FC<ExerciseModalProps> = ({
  exercise,
  onClose,
  onAddToWorkout
}) => {
  if (!exercise) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="ex-modal-title">
      <div className="modal-window" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-header-left">
            <span className="pill-badge category-badge">{exercise.category}</span>
            <span className={`pill-badge difficulty-badge ${exercise.difficulty.toLowerCase()}`}>
              {exercise.difficulty}
            </span>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            ?
          </button>
        </div>

        <div className="modal-media-wrapper">
          <img src={exercise.image} alt={exercise.name} className="modal-feature-img" />
        </div>

        <div className="modal-content-body">
          <h2 id="ex-modal-title" className="modal-title">{exercise.name}</h2>
          <p className="modal-target-muscles">
            <strong>Target Muscles:</strong> {exercise.targetMuscles}
          </p>
          <p className="modal-description-text">{exercise.description}</p>

          <div className="form-tips-section">
            <h4 className="tips-heading">COACHING EXECUTION CUES:</h4>
            <ul className="tips-list">
              {exercise.tips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </div>

          <div className="modal-meta-row">
            <span className="reps-box">Recommended Volume: <strong>{exercise.setsReps}</strong></span>
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="cta-btn secondary-btn" onClick={onClose}>
            CLOSE
          </button>
          <button
            type="button"
            className="cta-btn primary-btn"
            onClick={() => {
              onAddToWorkout(exercise);
              onClose();
            }}
          >
            ADD TO TODAY'S WORKOUT +
          </button>
        </div>
      </div>
    </div>
  );
};
