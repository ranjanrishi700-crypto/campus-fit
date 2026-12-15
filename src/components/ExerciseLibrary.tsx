import React, { useState, useMemo } from "react";
import { Exercise } from "../types";

interface ExerciseLibraryProps {
  exercises: Exercise[];
  onSelectExercise: (exercise: Exercise) => void;
}

const CATEGORIES = [
  "All",
  "Chest",
  "Back",
  "Legs",
  "Shoulders",
  "Arms",
  "Core",
  "Cardio",
  "Functional"
] as const;

export const ExerciseLibrary: React.FC<ExerciseLibraryProps> = ({
  exercises,
  onSelectExercise
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  /**
   * ==========================================================================
   * PROJECT 22 VIVA OBJECTIVE: DERIVED STATE DURING RENDER
   * ==========================================================================
   * We calculate `filteredExercises` purely during render using `useMemo`.
   * VIVA POINT: We deliberately DO NOT use a `useEffect` with `setFilteredExercises`!
   * Why? Putting filtered lists into an effect causes:
   * 1. A redundant second render cycle on every keystroke/filter click.
   * 2. The UI flashes stale data for 1 frame before the effect updates state.
   * 3. Sync bugs if state changes are decoupled.
   * Calculating during render is 100% synchronized and efficient.
   * ==========================================================================
   */
  const filteredExercises = useMemo(() => {
    return exercises.filter((ex) => {
      const matchesCategory =
        selectedCategory === "All" || ex.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        ex.name.toLowerCase().includes(q) ||
        ex.targetMuscles.toLowerCase().includes(q) ||
        ex.description.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [exercises, selectedCategory, searchQuery]);

  return (
    <section id="exercises" className="section-block">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header-row">
          <div>
            <span className="section-eyebrow">01 / TRAIN WITH PRECISION</span>
            <h2 className="section-heading">
              THE <span className="accent-highlight">EXERCISE</span> DIRECTORY
            </h2>
          </div>
          <p className="section-subtitle">
            Master the fundamentals. Clean lifting technique, biomechanically sound cues,
            and movement breakdowns for every major muscle group.
          </p>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="filter-panel">
          <div className="search-input-wrapper">
            <span className="search-icon" aria-hidden="true">??</span>
            <input
              type="text"
              className="gym-input search-input"
              placeholder="Search exercise by name or muscle group (e.g. Squat, Chest, Abs)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search exercise directory"
            />
            {searchQuery && (
              <button
                type="button"
                className="clear-search-btn"
                onClick={() => setSearchQuery("")}
                aria-label="Clear exercise search"
              >
                ?
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="category-scroll-container">
            {CATEGORIES.map((cat) => (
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
        </div>

        {/* Exercise Cards Grid */}
        <div className="exercise-card-grid">
          {filteredExercises.length > 0 ? (
            filteredExercises.map((exercise) => (
              <article key={exercise.id} className="exercise-card">
                <div className="exercise-card-media">
                  <img
                    src={exercise.image}
                    alt={exercise.name}
                    loading="lazy"
                    className="exercise-card-img"
                  />
                  <div className="exercise-media-badges">
                    <span className="pill-badge category-badge">{exercise.category}</span>
                    <span className={`pill-badge difficulty-badge ${exercise.difficulty.toLowerCase()}`}>
                      {exercise.difficulty}
                    </span>
                  </div>
                </div>

                <div className="exercise-card-body">
                  <div className="muscle-target-text">
                    <span className="accent-label">TARGET:</span> {exercise.targetMuscles}
                  </div>
                  <h3 className="exercise-name">{exercise.name}</h3>
                  <p className="exercise-desc">{exercise.description}</p>
                  
                  <div className="exercise-card-footer">
                    <span className="reps-tag">{exercise.setsReps}</span>
                    <button
                      type="button"
                      className="view-exercise-btn"
                      onClick={() => onSelectExercise(exercise)}
                    >
                      VIEW TECHNIQUE ?
                    </button>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="empty-state-box">
              <p className="empty-title">No exercises match "{searchQuery}"</p>
              <p className="empty-sub">Try changing your search term or select another category above.</p>
              <button
                type="button"
                className="cta-btn secondary-btn small-btn"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
