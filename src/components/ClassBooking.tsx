import React, { useState, useMemo } from "react";
import { GymClass } from "../types";

interface ClassBookingProps {
  classes: GymClass[];
  loading: boolean;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  bookedClassIds: number[];
  waitlistedClassIds: number[];
  onBookClass: (cls: GymClass) => void;
  onCancelBooking: (classId: number) => void;
  onJoinWaitlist: (cls: GymClass) => void;
  countdownDisplay: string;
  isPolling: boolean;
  onOpenVivaLab: () => void;
}

export const ClassBooking: React.FC<ClassBookingProps> = ({
  classes,
  loading,
  searchQuery,
  onSearchChange,
  bookedClassIds,
  waitlistedClassIds,
  onBookClass,
  onCancelBooking,
  onJoinWaitlist,
  countdownDisplay,
  isPolling,
  onOpenVivaLab
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedCoach, setSelectedCoach] = useState<string>("All");
  const [availabilityFilter, setAvailabilityFilter] = useState<"All" | "Available" | "Full">("All");

  // Extract unique instructors dynamically for the instructor dropdown
  const instructors = useMemo(() => {
    const set = new Set<string>();
    classes.forEach((c) => set.add(c.coach));
    return ["All", ...Array.from(set)];
  }, [classes]);

  const categories = ["All", "Strength", "HIIT", "Yoga", "Boxing", "Functional", "Spin", "Recovery"];

  /**
   * ==========================================================================
   * PROJECT 22 VIVA OBJECTIVE: DERIVED STATE CALCULATION
   * ==========================================================================
   * Derived state `filteredClasses` and capacity percentages are computed
   * during render via `useMemo` instead of an unnecessary `useEffect`.
   * ==========================================================================
   */
  const filteredClasses = useMemo(() => {
    return classes.filter((cls) => {
      const matchCat = selectedCategory === "All" || cls.category === selectedCategory;
      const matchCoach = selectedCoach === "All" || cls.coach === selectedCoach;
      const isFull = cls.booked >= cls.capacity;
      const matchAvail =
        availabilityFilter === "All"
          ? true
          : availabilityFilter === "Available"
          ? !isFull
          : isFull;

      return matchCat && matchCoach && matchAvail;
    });
  }, [classes, selectedCategory, selectedCoach, availabilityFilter]);

  return (
    <section id="classes" className="section-block">
      <div className="section-container">
        {/* Header with Next Class Countdown & Live Polling Badge */}
        <div className="section-header-row class-schedule-header">
          <div>
            <div className="schedule-badge-row">
              <span className="section-eyebrow">03 / LOCK IN YOUR SPOT</span>
              <div className="live-polling-badge" title="Live class capacity is polled via useEffect">
                <span className={`radar-dot ${isPolling ? "pulse" : ""}`}></span>
                <span>LIVE POLLING SYNC (5s)</span>
              </div>
            </div>
            <h2 className="section-heading">
              CLASS <span className="accent-highlight">SCHEDULE</span>
            </h2>
          </div>

          {/* Next Class Countdown Box */}
          <div className="countdown-banner-card">
            <div className="countdown-banner-meta">
              <span className="countdown-tag">UPCOMING SESSION</span>
              <span className="countdown-classname">STRENGTH LAB (Zone A)</span>
            </div>
            <div className="countdown-clock">
              <span className="clock-digits">{countdownDisplay}</span>
              <span className="clock-sub">HRS : MIN : SEC</span>
            </div>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="class-filter-bar">
          {/* Search Input (Demonstrating Race Safe Hook) */}
          <div className="search-input-wrapper class-search">
            <span className="search-icon" aria-hidden="true">??</span>
            <input
              type="text"
              className="gym-input search-input"
              placeholder="Search by class title, coach, or level..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search gym classes"
            />
            {loading && <span className="search-loading-tag">SYNCING...</span>}
          </div>

          {/* Instructor Filter Dropdown */}
          <div className="select-filter-wrapper">
            <label htmlFor="coach-select" className="filter-select-label">Instructor:</label>
            <select
              id="coach-select"
              className="gym-select"
              value={selectedCoach}
              onChange={(e) => setSelectedCoach(e.target.value)}
            >
              {instructors.map((coach) => (
                <option key={coach} value={coach}>
                  {coach === "All" ? "All Coaches" : `Coach ${coach}`}
                </option>
              ))}
            </select>
          </div>

          {/* Availability Filter Dropdown */}
          <div className="select-filter-wrapper">
            <label htmlFor="avail-select" className="filter-select-label">Availability:</label>
            <select
              id="avail-select"
              className="gym-select"
              value={availabilityFilter}
              onChange={(e) => setAvailabilityFilter(e.target.value as any)}
            >
              <option value="All">All Statuses</option>
              <option value="Available">Spots Open</option>
              <option value="Full">Full / Waitlist Only</option>
            </select>
          </div>

          {/* Viva Lab Button Shortcut */}
          <button
            type="button"
            className="viva-shortcut-btn"
            onClick={onOpenVivaLab}
            title="Inspect race condition in the interactive viva lab"
          >
            ? RACE CONDITION DEMO
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="category-scroll-container">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-pill-btn ${selectedCategory === cat ? "active" : ""}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Class Timetable List */}
        <div className="class-timetable-list">
          {filteredClasses.length > 0 ? (
            filteredClasses.map((cls) => {
              const spotsLeft = cls.capacity - cls.booked;
              const isFull = spotsLeft <= 0;
              const isBooked = bookedClassIds.includes(cls.id);
              const isWaitlisted = waitlistedClassIds.includes(cls.id);
              const percentBooked = Math.min(100, Math.round((cls.booked / cls.capacity) * 100));

              return (
                <article key={cls.id} className={`class-row-item ${isBooked ? "booked-row" : ""}`}>
                  {/* Time & Duration */}
                  <div className="class-time-block">
                    <span className="class-start-time">{cls.time}</span>
                    <span className="class-duration">{cls.duration}</span>
                  </div>

                  {/* Title, Coach, Category */}
                  <div className="class-info-block">
                    <div className="class-meta-tags">
                      <span className="class-category-tag">{cls.category}</span>
                      <span className="class-dot-separator">•</span>
                      <span className="class-level-tag">{cls.level}</span>
                      <span className="class-dot-separator">•</span>
                      <span className="class-room-tag">{cls.room}</span>
                    </div>
                    <h3 className="class-title-text">{cls.title}</h3>
                    <p className="class-coach-text">Led by Coach {cls.coach}</p>
                  </div>

                  {/* Live Capacity Bar */}
                  <div className="class-capacity-block">
                    <div className="capacity-text-row">
                      <span className={`spots-text ${isFull ? "spots-full" : "spots-open"}`}>
                        {isFull ? "CLASS FULL (0 SPOTS)" : `${spotsLeft} SPOTS REMAINING`}
                      </span>
                      <span className="capacity-ratio">
                        {cls.booked}/{cls.capacity}
                      </span>
                    </div>
                    <div className="capacity-bar-track" role="progressbar" aria-valuenow={cls.booked} aria-valuemin={0} aria-valuemax={cls.capacity}>
                      <div
                        className={`capacity-bar-fill ${isFull ? "bar-full" : ""}`}
                        style={{ width: `${percentBooked}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Booking Action Buttons */}
                  <div className="class-action-block">
                    {isBooked ? (
                      <button
                        type="button"
                        className="cta-btn cancel-booking-btn"
                        onClick={() => onCancelBooking(cls.id)}
                        aria-label={`Cancel booking for ${cls.title}`}
                      >
                        CANCEL BOOKING
                      </button>
                    ) : isWaitlisted ? (
                      <button
                        type="button"
                        className="cta-btn waitlisted-btn"
                        onClick={() => onCancelBooking(cls.id)}
                        aria-label={`Leave waitlist for ${cls.title}`}
                      >
                        WAITLISTED (LEAVE)
                      </button>
                    ) : isFull ? (
                      <button
                        type="button"
                        className="cta-btn waitlist-btn"
                        onClick={() => onJoinWaitlist(cls)}
                        aria-label={`Join waitlist for ${cls.title}`}
                      >
                        JOIN WAITLIST
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="cta-btn primary-btn book-class-btn"
                        onClick={() => onBookClass(cls)}
                        aria-label={`Book ${cls.title}`}
                      >
                        BOOK SPOT
                      </button>
                    )}
                  </div>
                </article>
              );
            })
          ) : (
            <div className="empty-state-box">
              <p className="empty-title">No classes match your selected filters</p>
              <p className="empty-sub">Try broadening your instructor, category, or search filters.</p>
              <button
                type="button"
                className="cta-btn secondary-btn small-btn"
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedCoach("All");
                  setAvailabilityFilter("All");
                  onSearchChange("");
                }}
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
