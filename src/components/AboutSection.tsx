import React from "react";

export const AboutSection: React.FC = () => {
  const pillars = [
    {
      num: "01",
      title: "PROFESSIONAL COMPETITION EQUIPMENT",
      desc: "Calibrated Eleiko powerlifting bars, competition benches, Concept2 ergs, custom squat rigs, and rubber bumper plates for serious athletic training."
    },
    {
      num: "02",
      title: "CERTIFIED EXPERT TRAINERS",
      desc: "No inexperienced gym floor spotters. Every trainer holds CSCS, USAW, or ACE credentials with strict focus on injury prevention and biomechanics."
    },
    {
      num: "03",
      title: "VIBRANT CAMPUS COMMUNITY",
      desc: "Train alongside classmates, engineering peers, and collegiate athletes who push you to break PRs without judgment or toxic gym culture."
    },
    {
      num: "04",
      title: "DESI-FRIENDLY NUTRITION SUPPORT",
      desc: "Custom macros designed for college cafeterias and hostel lifestyles, packed with paneer, soya, eggs, lentils, and cost-effective whole foods."
    },
    {
      num: "05",
      title: "BIOMETRIC PROGRESS TRACKING",
      desc: "Free InBody body-composition scans every month to track lean muscle gains, visceral fat changes, and strength power curves."
    },
    {
      num: "06",
      title: "HYGIENIC & ULTRA-CLEAN ENVIRONMENT",
      desc: "Hospital-grade air filtration, sanitization stations at every squat rack, spotless showers, clean lockers, and dry recovery saunas."
    },
    {
      num: "07",
      title: "24/7 ROUND-THE-CLOCK ACCESS",
      desc: "Exam season doesn't stop your gains. Swipe your encrypted biometric wristband or student RFID anytime, day or night."
    }
  ];

  return (
    <section id="about" className="section-block dark-panel-section">
      <div className="section-container">
        {/* Split Header */}
        <div className="about-split-layout">
          <div className="about-left-col">
            <span className="section-eyebrow">06 / WHY CAMPUSFIT IS DIFFERENT</span>
            <h2 className="section-heading">
              MORE THAN <br />
              <span className="accent-highlight">A GYM.</span>
            </h2>
            <p className="about-lead">
              CampusFit was founded to eliminate the typical student fitness dilemma:
              overpriced commercial chains with predatory contracts vs cramped, broken-down
              university basement rooms. We built a world-class athletic sanctuary where students
              train with purpose and graduate in the best physical shape of their lives.
            </p>
            <div className="about-metrics-pill">
              <div>
                <strong>12,000 SQ.FT</strong>
                <small>FACILITY SPACE</small>
              </div>
              <div className="metric-divider"></div>
              <div>
                <strong>16</strong>
                <small>POWER RACKS</small>
              </div>
              <div className="metric-divider"></div>
              <div>
                <strong>100%</strong>
                <small>STUDENT DRIVEN</small>
              </div>
            </div>
          </div>

          <div className="about-right-col">
            <div className="pillars-grid">
              {pillars.map((item) => (
                <div key={item.num} className="pillar-item">
                  <span className="pillar-number">{item.num}</span>
                  <div className="pillar-content">
                    <h3 className="pillar-title">{item.title}</h3>
                    <p className="pillar-desc">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
