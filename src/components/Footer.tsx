import React from "react";

interface FooterProps {
  onOpenVivaModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenVivaModal }) => {
  return (
    <footer className="footer-root">
      <div className="footer-container">
        {/* Brand & Mission */}
        <div className="footer-brand-col">
          <a href="#home" className="brand-logo" aria-label="CampusFit">
            <span className="brand-badge">CF</span>
            <span className="brand-text">
              CAMPUS<span className="accent-text">FIT</span>
            </span>
          </a>
          <p className="footer-tagline">
            Train hard. Recover smart. Stay relentless.
            Engineered for high-performing collegiate athletes and fitness enthusiasts.
          </p>
          <div className="footer-social-row">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-pill" aria-label="Instagram">
              Instagram
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="social-pill" aria-label="YouTube">
              YouTube
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-pill" aria-label="LinkedIn">
              LinkedIn
            </a>
            <a href="https://x.com" target="_blank" rel="noreferrer" className="social-pill" aria-label="Twitter X">
              X / Twitter
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="footer-links-col">
          <h4 className="footer-col-title">QUICK NAVIGATION</h4>
          <ul className="footer-nav-list">
            <li><a href="#home">Home</a></li>
            <li><a href="#exercises">Exercise Directory</a></li>
            <li><a href="#diet">Nutrition & Meals</a></li>
            <li><a href="#classes">Class Schedule</a></li>
            <li><a href="#membership">Membership Plans</a></li>
            <li><a href="#trainers">Certified Trainers</a></li>
            <li><a href="#about">About CampusFit</a></li>
            <li><a href="#contact">Contact & Location</a></li>
          </ul>
        </div>

        {/* Hours & Help Column */}
        <div className="footer-links-col">
          <h4 className="footer-col-title">OPERATIONAL HOURS</h4>
          <p className="footer-text">
            <strong>Desk & Staffed:</strong><br />
            Mon - Sat: 5:30 AM - 11:00 PM<br />
            Sun: 6:00 AM - 9:00 PM
          </p>
          <p className="footer-text">
            <strong>Keycard Access:</strong><br />
            24 Hours / 7 Days a Week
          </p>
          <button
            type="button"
            className="viva-footer-link"
            onClick={onOpenVivaModal}
          >
            ? Open Viva Exam Notes & Race Inspector
          </button>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="footer-bottom-bar">
        <div className="bottom-bar-container">
          <p>© {new Date().getFullYear()} CampusFit Performance Club. Built with React 19 + Vite.</p>
          <p className="academic-disclaimer">
            Project 22 Learning Capstone • Focus: <code>useEffect</code> Race Condition, Teardown & StrictMode
          </p>
        </div>
      </div>
    </footer>
  );
};
