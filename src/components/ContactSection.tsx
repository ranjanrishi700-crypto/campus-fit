import React, { useState } from "react";

interface ContactSectionProps {
  onSendMessage: (name: string, email: string, message: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onSendMessage }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [goal, setGoal] = useState("Muscle Gain");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    onSendMessage(name, email, `Goal: ${goal} | Note: ${message || "Interested in campus membership."}`);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section id="contact" className="section-block contact-section">
      <div className="section-container">
        <div className="contact-grid-layout">
          {/* Left Column: Details & Hours */}
          <div className="contact-info-col">
            <span className="section-eyebrow">07 / GET IN TOUCH</span>
            <h2 className="section-heading">
              READY TO <br />
              <span className="accent-highlight">COMMENCE?</span>
            </h2>
            <p className="contact-lead-text">
              Drop by for a free facility tour, body composition scan, and a pre-workout sample.
              Our coaches are on the gym floor 7 days a week.
            </p>

            <div className="info-cards-stack">
              <div className="info-card">
                <span className="info-icon" aria-hidden="true">??</span>
                <div>
                  <h3 className="info-title">CAMPUS PERFORMANCE CENTER</h3>
                  <p className="info-detail">
                    Plot 18, Tech Park Outer Ring Road, Near Central University Gate 3,
                    Bengaluru, Karnataka 560100
                  </p>
                </div>
              </div>

              <div className="info-card">
                <span className="info-icon" aria-hidden="true">?</span>
                <div>
                  <h3 className="info-title">HOURS OF OPERATION</h3>
                  <p className="info-detail">
                    <strong>Standard Desk Hours:</strong> Mon–Sat: 5:30 AM – 11:00 PM | Sun: 6:00 AM – 9:00 PM
                  </p>
                  <p className="info-sub">
                    <em>24/7 Keycard & RFID Turnstile Access for PRO & ELITE members.</em>
                  </p>
                </div>
              </div>

              <div className="info-card">
                <span className="info-icon" aria-hidden="true">??</span>
                <div>
                  <h3 className="info-title">DIRECT INQUIRIES</h3>
                  <p className="info-detail">
                    Phone: +91 98765 43210 / +91 80 4567 8900 <br />
                    Email: admissions@campusfit.club / support@campusfit.club
                  </p>
                </div>
              </div>
            </div>

            {/* Styled Google Maps Preview Placeholder */}
            <div className="map-placeholder-card">
              <div className="map-overlay-details">
                <span className="map-pin">??</span>
                <div>
                  <strong>CampusFit Iron Arena</strong>
                  <p>250m from Central Metro & University Library</p>
                </div>
              </div>
              <div className="map-actions">
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="cta-btn secondary-btn small-btn"
                >
                  OPEN IN GOOGLE MAPS ?
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Inquiry Form */}
          <div className="contact-form-col">
            <div className="contact-form-card">
              <h3 className="form-heading">SCHEDULE A FREE COACH CONSULTATION</h3>
              <p className="form-subheading">
                Fill out the form below and an athletic coach will reach out within 2 business hours.
              </p>

              <form onSubmit={handleSubmit} className="gym-contact-form">
                <div className="form-group">
                  <label htmlFor="contact-name" className="form-label">Full Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    className="gym-input"
                    placeholder="e.g. Rahul Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email" className="form-label">University / Personal Email *</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    className="gym-input"
                    placeholder="e.g. rahul@university.edu.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-goal" className="form-label">Primary Fitness Goal</label>
                  <select
                    id="contact-goal"
                    className="gym-select"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                  >
                    <option value="Muscle Gain">Muscle Gain & Hypertrophy</option>
                    <option value="Fat Loss">Fat Loss & Conditioning</option>
                    <option value="Powerlifting">Powerlifting & Strength</option>
                    <option value="General Health">General Athletic Health</option>
                    <option value="Sports Conditioning">Inter-Collegiate Sports Prep</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-msg" className="form-label">Message / Questions (Optional)</label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    className="gym-textarea"
                    placeholder="Tell us about your fitness experience, injuries, or preferred training schedule..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  ></textarea>
                </div>

                <button type="submit" className="cta-btn primary-btn large-btn full-width">
                  REQUEST COACH CONSULTATION ?
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
