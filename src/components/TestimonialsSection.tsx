import React from "react";
import { Testimonial } from "../types";

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  testimonials
}) => {
  return (
    <section className="section-block">
      <div className="section-container">
        {/* Header */}
        <div className="section-header-row text-center-row">
          <div>
            <span className="section-eyebrow">ATHLETE TRANSFORMATIONS</span>
            <h2 className="section-heading">
              BUILT BY <span className="accent-highlight">CONSISTENCY</span>
            </h2>
          </div>
          <p className="section-subtitle">
            Realistic experiences from campus members balancing intense coursework,
            projects, and physical excellence.
          </p>
        </div>

        {/* 3 Testimonials Grid */}
        <div className="testimonials-grid">
          {testimonials.map((item) => (
            <article key={item.id} className="testimonial-card">
              <div className="testimonial-header">
                <div className="avatar-circle">{item.avatar}</div>
                <div>
                  <h3 className="testimonial-author">{item.name}</h3>
                  <span className="testimonial-role">{item.role}</span>
                </div>
              </div>

              <div className="star-rating" aria-label={`Rating: ${item.rating} out of 5 stars`}>
                {"?".repeat(item.rating)}
              </div>

              <blockquote className="testimonial-quote">
                "{item.quote}"
              </blockquote>

              <div className="achievement-pill">
                <span className="accent-check">?</span>
                <span>{item.achievement}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
