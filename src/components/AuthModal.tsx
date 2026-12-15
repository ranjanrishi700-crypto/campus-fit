import React, { useState } from "react";
import { User } from "../types";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: User | null;
  onLoginSuccess: (user: User) => void;
  onLogout: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onLoginSuccess,
  onLogout
}) => {
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [goal, setGoal] = useState("Muscle Gain");
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  // Retrieve stored users from localStorage
  const getStoredUsers = (): User[] => {
    try {
      const data = localStorage.getItem("campusfit_users");
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const users = getStoredUsers();
    const found = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );

    if (found) {
      localStorage.setItem("campusfit_current_user", JSON.stringify(found));
      onLoginSuccess(found);
      onClose();
    } else {
      setError("Invalid email or password. Please try again or create an account.");
    }
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !email.trim() || !password) {
      setError("Please complete all required fields.");
      return;
    }

    const users = getStoredUsers();
    if (users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) {
      setError("An account with this email already exists. Please log in.");
      return;
    }

    const newUser: User = {
      id: "user-" + Date.now(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      studentId: studentId.trim() || "CF-" + Math.floor(1000 + Math.random() * 9000),
      membershipTier: "PRO Pass (Trial)",
      goal,
      joinedDate: new Date().toLocaleDateString(),
      bookedClasses: []
    };

    const updatedUsers = [...users, newUser];
    localStorage.setItem("campusfit_users", JSON.stringify(updatedUsers));
    localStorage.setItem("campusfit_current_user", JSON.stringify(newUser));
    onLoginSuccess(newUser);
    onClose();
  };

  const handleDemoLogin = () => {
    const demoUser: User = {
      id: "demo-student-01",
      name: "Aryan Verma",
      email: "aryan.v@campus.edu.in",
      password: "password123",
      studentId: "22BCE2094",
      membershipTier: "PRO Student Athlete",
      goal: "Muscle Gain & Hypertrophy",
      joinedDate: "12 Oct 2026",
      bookedClasses: [1]
    };
    const users = getStoredUsers();
    if (!users.some((u) => u.email === demoUser.email)) {
      localStorage.setItem("campusfit_users", JSON.stringify([...users, demoUser]));
    }
    localStorage.setItem("campusfit_current_user", JSON.stringify(demoUser));
    onLoginSuccess(demoUser);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="auth-modal-title">
      <div className="modal-window auth-modal-window" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header">
          <div className="modal-header-left">
            <span className="pill-badge accent-badge">CAMPUSFIT ATHLETE PORTAL</span>
            <h2 id="auth-modal-title" className="modal-title">
              {currentUser ? "Member Profile" : authMode === "login" ? "Athlete Login" : "Join CampusFit"}
            </h2>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            ?
          </button>
        </div>

        <div className="modal-content-body">
          {currentUser ? (
            /* Logged In Profile Screen */
            <div className="profile-view-box">
              <div className="profile-avatar-row">
                <div className="profile-avatar-big">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="profile-name">{currentUser.name}</h3>
                  <span className="profile-tier-badge">{currentUser.membershipTier || "Active Member"}</span>
                </div>
              </div>

              <div className="profile-details-grid">
                <div className="profile-item">
                  <span className="profile-label">Email</span>
                  <strong className="profile-val">{currentUser.email}</strong>
                </div>
                <div className="profile-item">
                  <span className="profile-label">Student / Member ID</span>
                  <strong className="profile-val">{currentUser.studentId || "N/A"}</strong>
                </div>
                <div className="profile-item">
                  <span className="profile-label">Fitness Ambition</span>
                  <strong className="profile-val">{currentUser.goal || "General Health"}</strong>
                </div>
                <div className="profile-item">
                  <span className="profile-label">Active Bookings</span>
                  <strong className="profile-val accent-text">{currentUser.bookedClasses?.length || 0} Sessions</strong>
                </div>
              </div>

              <div className="profile-storage-note">
                <span className="storage-icon">??</span>
                <span>Session is securely saved in your browser's <code>localStorage</code>.</span>
              </div>

              <div className="modal-footer no-padding" style={{ marginTop: "1.5rem" }}>
                <button type="button" className="cta-btn secondary-btn" onClick={onClose}>
                  CLOSE
                </button>
                <button
                  type="button"
                  className="cta-btn cancel-booking-btn"
                  onClick={() => {
                    localStorage.removeItem("campusfit_current_user");
                    onLogout();
                    onClose();
                  }}
                >
                  LOGOUT OF ACCOUNT
                </button>
              </div>
            </div>
          ) : (
            /* Login & Signup Forms */
            <div>
              {/* Tab Selector */}
              <div className="auth-tab-switch">
                <button
                  type="button"
                  className={`auth-switch-btn ${authMode === "login" ? "active" : ""}`}
                  onClick={() => {
                    setAuthMode("login");
                    setError(null);
                  }}
                >
                  SIGN IN
                </button>
                <button
                  type="button"
                  className={`auth-switch-btn ${authMode === "signup" ? "active" : ""}`}
                  onClick={() => {
                    setAuthMode("signup");
                    setError(null);
                  }}
                >
                  CREATE NEW ACCOUNT
                </button>
              </div>

              {error && <div className="status-callout callout-buggy">{error}</div>}

              {authMode === "login" ? (
                <form onSubmit={handleLogin} className="gym-contact-form">
                  <div className="form-group">
                    <label className="form-label" htmlFor="login-email">Campus / Personal Email</label>
                    <input
                      id="login-email"
                      type="email"
                      required
                      className="gym-input"
                      placeholder="e.g. aryan.v@campus.edu.in"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="login-password">Password</label>
                    <input
                      id="login-password"
                      type="password"
                      required
                      className="gym-input"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>

                  <div className="auth-action-stack">
                    <button type="submit" className="cta-btn primary-btn large-btn full-width">
                      SIGN IN TO ATHLETE DASHBOARD ?
                    </button>

                    <button
                      type="button"
                      className="cta-btn secondary-btn full-width"
                      onClick={handleDemoLogin}
                    >
                      ? 1-CLICK DEMO LOGIN (For Viva Examination)
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleSignup} className="gym-contact-form">
                  <div className="form-group">
                    <label className="form-label" htmlFor="signup-name">Full Name *</label>
                    <input
                      id="signup-name"
                      type="text"
                      required
                      className="gym-input"
                      placeholder="e.g. Rahul Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="signup-email">Email Address *</label>
                    <input
                      id="signup-email"
                      type="email"
                      required
                      className="gym-input"
                      placeholder="e.g. rahul@university.edu"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="signup-student-id">Student ID / Roll No (For 10% Discount)</label>
                    <input
                      id="signup-student-id"
                      type="text"
                      className="gym-input"
                      placeholder="e.g. 23BCS1089"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="signup-goal">Primary Fitness Goal</label>
                    <select
                      id="signup-goal"
                      className="gym-select"
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                    >
                      <option value="Muscle Gain">Muscle Gain & Hypertrophy</option>
                      <option value="Fat Loss">Fat Loss & Conditioning</option>
                      <option value="Powerlifting">Powerlifting & Strength</option>
                      <option value="Endurance">General Health & Longevity</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="signup-password">Create Password *</label>
                    <input
                      id="signup-password"
                      type="password"
                      required
                      className="gym-input"
                      placeholder="At least 6 characters"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>

                  <button type="submit" className="cta-btn primary-btn large-btn full-width">
                    CREATE ACCOUNT & SAVE TO LOCALSTORAGE ?
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
