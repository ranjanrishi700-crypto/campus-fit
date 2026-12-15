# CAMPUSFIT — Premium Performance Gym & Class Booking Platform

A modern, high-end athletic gym web platform built with **React 19 + Vite**, pure **custom CSS**, and **LocalStorage authentication**, engineered to fulfill and demonstrate all learning requirements for **Project 22: Gym Class Booking and the useEffect Race Condition**.

---

## Quick Start (How to Run in VS Code)

### Prerequisites
- Node.js (v18 or higher recommended)
- VS Code (or any modern code editor)

### Step-by-Step Instructions
1. **Open in VS Code**:
   - Extract the ZIP folder.
   - Open VS Code, click **File ? Open Folder...** and select the folder containing `package.json` (`campus-fit-booking`).
2. **Open the Terminal**:
   - Press ``Ctrl + ` `` (or navigate to **Terminal ? New Terminal**).
3. **Install Dependencies**:
   ```bash
   npm install
   ```
4. **Start the Development Server**:
   ```bash
   npm run dev
   ```
5. **Open in Browser**:
   - Click the local URL displayed in the terminal (usually `http://localhost:5173`).
6. **Type Check & Production Build**:
   ```bash
   npm run typecheck
   npm run build
   ```

---

## Key Features & Highlights

### 1. Dark Athletic Aesthetic & Responsive Design
- Inspired by premier athletic clubs (Equinox, Cult.fit, F45, Gold\'s Gym) with a custom `#080908` charcoal theme, high-voltage neon lime (`#ccff00`) accents, and bold condensed typography (*Barlow Condensed* & *DM Sans*).
- Fluid mobile-first responsiveness tested across 1440px, 1024px, 768px, and 480px.
- Sticky frosted-glass navbar with smooth theme toggle (Dark/Light mode) and animated mobile navigation drawer.

### 2. Athlete Authentication & LocalStorage Persistence
- **Sign In / Sign Up Modal**: Complete account registration (Name, Email, Student ID, Fitness Goal, Password).
- **LocalStorage Persistence**:
  - Registered users stored under `campusfit_users`.
  - Active session stored under `campusfit_current_user`.
  - Booked classes automatically saved and restored per user.
- **1-Click Demo Login**: Includes a quick demo button to log in as a student athlete instantly during presentations without typing.

### 3. Exercise Library (8 Target Muscle Groups)
- Comprehensive directory covering **Chest**, **Back**, **Legs**, **Shoulders**, **Arms**, **Core**, **Cardio**, and **Functional**.
- Live search and category filters.
- Interactive **"View Technique"** modal with coaching execution cues, recommended sets/reps, and workout logging.

### 4. Scientific Nutrition & Diet Section
- Goals: Muscle Gain, Fat Loss, Maintenance, High-Protein, and Indian-Friendly recipes (Paneer Tikka, Chicken Bowls, Moong Sprouts, Soya chunks).
- Macro cards displaying **Calories**, **Protein**, **Carbs**, and **Fats**.
- Interactive **"GET YOUR DIET PLAN"** macro calculator modal that derives daily target calories and protein grams based on body weight.

### 5. Class Booking & Timetable
- Class schedule featuring coaches, time slots, duration, difficulty, and room locations.
- **Filters**: Real-time search, Category filter, Instructor filter, and Availability filter (All, Available, Full/Waitlist).
- **Real-Time Booking Actions**: Book spot, Cancel booking, and **Waitlist Queue** when capacity reaches 100%.

---

## Project 22 — University Viva & Interview Guide

### 1. The Search Race Condition & Out-of-Order Responses
- **The Problem**: When a user types rapidly (e.g., `"S"` ? `"St"` ? `"Str"`), three asynchronous requests enter in-flight. Because of network variance or query complexity, `"S"` might take 1200ms while `"Str"` takes only 200ms. Without cleanup, `"Str"` finishes first, but `"S"` finishes later and **overwrites** the results with stale data.
- **The Solution (`AbortController` & Cleanup)**:
  ```ts
  useEffect(() => {
    const controller = new AbortController();
    const id = ++requestIdRef.current;

    fetchResults(query, controller.signal).then((data) => {
      // Ignore if aborted or superseded by a newer query
      if (controller.signal.aborted || id !== requestIdRef.current) return;
      setResults(data);
    });

    // Cleanup runs BEFORE the next effect execution or upon unmount
    return () => {
      controller.abort();
    };
  }, [query]);
  ```
- **Interactive Viva Laboratory**: Click the **"VIVA LAB"** button on the navbar or timetable to toggle between **Race-Safe Mode** and **Buggy Mode**, run a simulated keystroke sequence, and view live request telemetry.

### 2. Interval & Timer Teardown (Polling & Countdown)
- **Live Capacity Polling**: A 5-second polling interval simulates live gym floor check-ins.
- **Next Class Countdown**: A 1-second interval updates the countdown clock.
- **Why Teardown Matters**:
  ```ts
  useEffect(() => {
    const timer = window.setInterval(() => { ... }, 1000);
    return () => window.clearInterval(timer); // Critical teardown!
  }, []);
  ```
  Failing to clear intervals causes memory leaks, duplicate timers on re-render, and React warnings about updating state on unmounted components.

### 3. StrictMode Double-Invocation
- In development, `React.StrictMode` intentionally mounts, unmounts, and re-mounts components.
- **Purpose**: It exposes missing cleanup functions. If an effect starts an interval or subscription without returning teardown logic, the double mount makes the leak immediately apparent.

### 4. Derived State Discipline (Rendering vs useEffect)
- **Anti-Pattern**: Copying filtered classes or formatting time strings into an extra state variable via `useEffect`:
  ```ts
  // ? ANTI-PATTERN: Extra state + unnecessary useEffect
  const [filtered, setFiltered] = useState([]);
  useEffect(() => { setFiltered(list.filter(...)); }, [list]);
  ```
- **Best Practice (Used in CampusFit)**: Compute derived state directly during render using `useMemo`:
  ```ts
  // ? BEST PRACTICE: Derived state during render
  const filtered = useMemo(() => list.filter(...), [list]);
  ```
  This eliminates an unnecessary render pass, prevents frame flickering, and eliminates synchronization bugs.

---

## Tech Stack
- **Framework**: React 19 (Vite)
- **Language**: TypeScript (`strict: true`, clean typecheck)
- **Styling**: Pure Semantic HTML & Custom Modern CSS
- **Persistence**: Browser `localStorage` API
