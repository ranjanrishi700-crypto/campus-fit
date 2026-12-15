import React, { useState } from "react";
import { MembershipPlan, Trainer, Meal } from "../types";

interface BookingModalProps {
  plan: MembershipPlan | null;
  trainer: Trainer | null;
  meal: Meal | null;
  onClose: () => void;
  onConfirm: (msg: string) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  plan,
  trainer,
  meal,
  onClose,
  onConfirm
}) => {
  const [studentId, setStudentId] = useState("");
  const [phone, setPhone] = useState("");

  if (!plan && !trainer && !meal) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (plan) {
      onConfirm(`Enrolled in ${plan.name} pass (${plan.price}${plan.period})! Welcome to CampusFit!`);
    } else if (trainer) {
      onConfirm(`1-on-1 consultation booked with Coach ${trainer.name}! They will call your number.`);
    } else if (meal) {
      onConfirm(`Meal details for ${meal.name} sent to your email!`);
    }
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="booking-modal-title">
      <div className="modal-window" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-header-left">
            <span className="pill-badge accent-badge">
              {plan ? "MEMBERSHIP ENROLLMENT" : trainer ? "COACH CONSULTATION" : "RECIPE & NUTRITION"}
            </span>
            <h2 id="booking-modal-title" className="modal-title">
              {plan ? `Join ${plan.name} Tier` : trainer ? `Book with ${trainer.name}` : meal?.name}
            </h2>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            ?
          </button>
        </div>

        <div className="modal-content-body">
          {plan && (
            <div className="modal-summary-box">
              <div className="summary-price-tag">
                <span className="summary-price">{plan.price}</span>
                <span className="summary-period">{plan.period}</span>
              </div>
              <p className="summary-tagline">{plan.tagline}</p>
              <ul className="summary-features">
                {plan.features.slice(0, 4).map((f, i) => (
                  <li key={i}>? {f}</li>
                ))}
              </ul>
            </div>
          )}

          {trainer && (
            <div className="modal-summary-box">
              <p>
                <strong>Specialty:</strong> {trainer.specialty}
              </p>
              <p>
                <strong>Credentials:</strong> {trainer.certifications} • {trainer.experience}
              </p>
              <p className="summary-quote">"{trainer.quote}"</p>
            </div>
          )}

          {meal && (
            <div className="modal-summary-box">
              <p><strong>Ingredients:</strong> {meal.ingredients}</p>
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
            </div>
          )}

          {!meal && (
            <form onSubmit={handleSubmit} className="gym-contact-form">
              <div className="form-group">
                <label className="form-label" htmlFor="modal-student-id">Student / University ID (Optional)</label>
                <input
                  id="modal-student-id"
                  type="text"
                  className="gym-input"
                  placeholder="e.g. 21BCE1048 (for 10% discount)"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="modal-phone">Phone / WhatsApp Number *</label>
                <input
                  id="modal-phone"
                  type="tel"
                  required
                  className="gym-input"
                  placeholder="e.g. +91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="modal-footer no-padding">
                <button type="button" className="cta-btn secondary-btn" onClick={onClose}>
                  CANCEL
                </button>
                <button type="submit" className="cta-btn primary-btn">
                  {plan ? "PROCEED TO PASS ACTIVATION ?" : "CONFIRM COACH CONSULTATION ?"}
                </button>
              </div>
            </form>
          )}

          {meal && (
            <div className="modal-footer no-padding">
              <button type="button" className="cta-btn secondary-btn" onClick={onClose}>
                CLOSE
              </button>
              <button
                type="button"
                className="cta-btn primary-btn"
                onClick={() => {
                  onConfirm(`Recipe for ${meal.name} copied to clipboard & saved!`);
                  onClose();
                }}
              >
                SAVE TO MY MEAL PLAN ?
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
