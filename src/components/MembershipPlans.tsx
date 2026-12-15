import React from "react";
import { MembershipPlan } from "../types";

interface MembershipPlansProps {
  plans: MembershipPlan[];
  onSelectPlan: (plan: MembershipPlan) => void;
}

export const MembershipPlans: React.FC<MembershipPlansProps> = ({
  plans,
  onSelectPlan
}) => {
  return (
    <section id="membership" className="section-block dark-panel-section">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header-row text-center-row">
          <div>
            <span className="section-eyebrow">04 / UNCOMPROMISED COMMITMENT</span>
            <h2 className="section-heading">
              MEMBERSHIP <span className="accent-highlight">TIERS</span>
            </h2>
          </div>
          <p className="section-subtitle">
            No long-term predatory lock-ins. Flexible semester passes, student discounts,
            and complete access to state-of-the-art facilities.
          </p>
        </div>

        {/* 3 Pricing Cards Grid */}
        <div className="membership-grid">
          {plans.map((plan) => (
            <article
              key={plan.id}
              className={`membership-card ${plan.featured ? "featured-card" : ""}`}
            >
              {plan.featured && (
                <div className="popular-ribbon">
                  <span>MOST POPULAR</span>
                </div>
              )}

              <div className="plan-header">
                <span className="plan-name-tag">{plan.name}</span>
                <p className="plan-tagline">{plan.tagline}</p>
                <div className="plan-price-wrapper">
                  <span className="plan-price-amount">{plan.price}</span>
                  <span className="plan-price-period">{plan.period}</span>
                </div>
              </div>

              <div className="plan-divider"></div>

              <ul className="plan-feature-list">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="plan-feature-item">
                    <span className="feature-check" aria-hidden="true">?</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="plan-action-wrapper">
                <button
                  type="button"
                  className={`cta-btn ${plan.featured ? "primary-btn" : "secondary-btn"} full-width plan-cta-btn`}
                  onClick={() => onSelectPlan(plan)}
                >
                  JOIN {plan.name} PASS ?
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Student Guarantee Box */}
        <div className="student-perk-banner">
          <div className="perk-badge">CAMPUS ADVANTAGE</div>
          <p>
            <strong>Valid College Student ID?</strong> Present your campus card at the front desk
            or enter code <code>CAMPUS10</code> during enrollment for an extra 10% student discount.
          </p>
        </div>
      </div>
    </section>
  );
};
