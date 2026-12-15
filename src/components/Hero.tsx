import React from "react";

interface HeroProps {
  countdownTime: string;
  nextClassName: string;
  onStartJourney: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  countdownTime,
  nextClassName,
  onStartJourney
}) => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        {/* Left Column: Hero Copy & Statistics */}
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-pulse"></span>
            CAMPUS PERFORMANCE & STRENGTH CLUB
          </div>

          <h1 className="hero-title">
            BUILD YOUR <br />
            <span className="accent-highlight">STRONGER</span> SELF.
          </h1>

          <p className="hero-lead">
            Train with purpose. Eat smarter. Track your progress.
            High-performance barbell training, metabolic conditioning, and structured
            nutrition engineered specifically for university student-athletes.
          </p>

          <div className="hero-cta-group">
            <button
              type="button"
              className="cta-btn primary-btn large-btn"
              onClick={onStartJourney}
            >
              START YOUR JOURNEY ?
            </button>
            <a href="#classes" className="cta-btn secondary-btn large-btn">
              VIEW CLASSES ?
            </a>
          </div>

          {/* Hero Statistics Bar */}
          <div className="hero-stats-grid">
            <div className="stat-card">
              <span className="stat-number">2.4K+</span>
              <span className="stat-label">ACTIVE MEMBERS</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">42</span>
              <span className="stat-label">WEEKLY CLASSES</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">24/7</span>
              <span className="stat-label">BIOMETRIC ACCESS</span>
            </div>
            <div className="stat-card countdown-stat-card">
              <span className="countdown-preview-label">NEXT CLASS ({nextClassName})</span>
              <span className="stat-number countdown-digits">{countdownTime}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Visual Showcase */}
        <div className="hero-visual">
          <div className="hero-image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85"
              alt="Athlete training with barbell at CampusFit"
              className="hero-image"
              loading="eager"
            />
            <div className="hero-image-overlay"></div>
            <div className="hero-floating-card">
              <span className="floating-tag">FACILITY ZONE 01</span>
              <h3 className="floating-title">COMMERCIAL IRON & RIGS</h3>
              <p className="floating-sub">Eleiko Competition Plates & Concept2 Stations</p>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Animated Athletic Ticker */}
      <div className="ticker-banner" aria-hidden="true">
        <div className="ticker-track">
          <span>STRENGTH</span>
          <span className="ticker-dot">•</span>
          <span>CONDITIONING</span>
          <span className="ticker-dot">•</span>
          <span>NUTRITION</span>
          <span className="ticker-dot">•</span>
          <span>MOBILITY</span>
          <span className="ticker-dot">•</span>
          <span>COMMUNITY</span>
          <span className="ticker-dot">•</span>
          <span>CONSISTENCY</span>
          <span className="ticker-dot">•</span>
          <span>STRENGTH</span>
          <span className="ticker-dot">•</span>
          <span>CONDITIONING</span>
          <span className="ticker-dot">•</span>
          <span>NUTRITION</span>
          <span className="ticker-dot">•</span>
          <span>MOBILITY</span>
          <span className="ticker-dot">•</span>
          <span>COMMUNITY</span>
          <span className="ticker-dot">•</span>
          <span>CONSISTENCY</span>
        </div>
      </div>
    </section>
  );
};
