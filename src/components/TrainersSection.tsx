import React from "react";
import { Trainer } from "../types";

interface TrainersSectionProps {
  trainers: Trainer[];
  onBookTrainer: (trainer: Trainer) => void;
}

export const TrainersSection: React.FC<TrainersSectionProps> = ({
  trainers,
  onBookTrainer
}) => {
  return (
    <section id="trainers" className="section-block">
      <div className="section-container">
        {/* Split Header */}
        <div className="section-header-row">
          <div>
            <span className="section-eyebrow">05 / ELITE COACHING</span>
            <h2 className="section-heading">
              MEET THE <span className="accent-highlight">COACHES</span>
            </h2>
          </div>
          <p className="section-subtitle">
            Every coach at CampusFit holds nationally accredited certifications,
            competitive lifting experience, and a genuine passion for university athletic development.
          </p>
        </div>

        {/* 4 Trainer Cards Grid */}
        <div className="trainer-grid">
          {trainers.map((trainer) => (
            <article key={trainer.id} className="trainer-card">
              <div className="trainer-media-box">
                <img
                  src={trainer.image}
                  alt={`Coach ${trainer.name}`}
                  loading="lazy"
                  className="trainer-photo"
                />
                <div className="trainer-badges">
                  <span className="pill-badge cert-badge">{trainer.certifications}</span>
                  <span className="pill-badge exp-badge">{trainer.experience}</span>
                </div>
              </div>

              <div className="trainer-info-box">
                <span className="trainer-specialty">{trainer.specialty}</span>
                <h3 className="trainer-name">{trainer.name}</h3>
                <p className="trainer-bio">{trainer.bio}</p>
                <blockquote className="trainer-quote">"{trainer.quote}"</blockquote>

                <div className="trainer-action-row">
                  <button
                    type="button"
                    className="cta-btn primary-btn small-btn full-width"
                    onClick={() => onBookTrainer(trainer)}
                  >
                    BOOK 1-ON-1 SESSION ?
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
