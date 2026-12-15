import React, { useState } from "react";
import { User } from "../types";

interface NavbarProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
  onOpenVivaModal: () => void;
  onOpenJoinModal: () => void;
  currentUser: User | null;
  onOpenAuthModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  onOpenVivaModal,
  onOpenJoinModal,
  currentUser,
  onOpenAuthModal
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Exercises", href: "#exercises" },
    { label: "Diet", href: "#diet" },
    { label: "Classes", href: "#classes" },
    { label: "Membership", href: "#membership" },
    { label: "Trainers", href: "#trainers" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" }
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="navbar-root">
      <div className="nav-container">
        {/* Brand Logo */}
        <a href="#home" className="brand-logo" aria-label="CampusFit Home">
          <span className="brand-badge">CF</span>
          <span className="brand-text">
            CAMPUS<span className="accent-text">FIT</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="nav-item">
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="nav-actions">
          {/* Viva Inspector Button */}
          <button
            type="button"
            className="viva-pill-btn"
            onClick={onOpenVivaModal}
            title="Open React useEffect Viva Demonstration"
          >
            <span className="viva-dot"></span>
            VIVA LAB
          </button>

          {/* Theme Switcher */}
          <button
            type="button"
            className="icon-btn theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? "?" : "?"}
          </button>

          {/* User Auth Profile Button */}
          {currentUser ? (
            <button
              type="button"
              className="user-profile-badge-btn"
              onClick={onOpenAuthModal}
              title="View your logged in athlete profile"
            >
              <span className="user-initial-circle">
                {currentUser.name.charAt(0).toUpperCase()}
              </span>
              <span className="user-name-text">{currentUser.name.split(" ")[0]}</span>
            </button>
          ) : (
            <button
              type="button"
              className="cta-btn secondary-btn small-btn desktop-auth-btn"
              onClick={onOpenAuthModal}
            >
              LOGIN / SIGNUP
            </button>
          )}

          {/* Join Now CTA */}
          <button
            type="button"
            className="cta-btn primary-btn small-btn desktop-cta"
            onClick={onOpenJoinModal}
          >
            JOIN NOW
          </button>

          {/* Hamburger Menu Toggle for Mobile */}
          <button
            type="button"
            className="hamburger-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
          >
            <span className={`hamburger-bar ${mobileMenuOpen ? "open-top" : ""}`}></span>
            <span className={`hamburger-bar ${mobileMenuOpen ? "open-mid" : ""}`}></span>
            <span className={`hamburger-bar ${mobileMenuOpen ? "open-bot" : ""}`}></span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div className={`mobile-nav-drawer ${mobileMenuOpen ? "active" : ""}`}>
        <div className="mobile-nav-links">
          {/* Mobile Profile / Auth status */}
          <div className="mobile-auth-banner">
            {currentUser ? (
              <div className="mobile-user-status" onClick={() => { setMobileMenuOpen(false); onOpenAuthModal(); }}>
                <span className="user-initial-circle">{currentUser.name.charAt(0).toUpperCase()}</span>
                <div>
                  <strong>{currentUser.name}</strong>
                  <small>{currentUser.membershipTier || "Active Member"}</small>
                </div>
              </div>
            ) : (
              <button
                type="button"
                className="cta-btn secondary-btn full-width"
                onClick={() => { setMobileMenuOpen(false); onOpenAuthModal(); }}
              >
                LOGIN / SIGN UP (LOCALSTORAGE)
              </button>
            )}
          </div>

          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="mobile-nav-item"
              onClick={handleLinkClick}
            >
              {link.label}
            </a>
          ))}
          <div className="mobile-drawer-cta">
            <button
              type="button"
              className="cta-btn primary-btn full-width"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenJoinModal();
              }}
            >
              JOIN NOW — GET PASS
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
