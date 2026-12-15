import React, { useState, useEffect, useMemo, useRef } from "react";
import { initialClasses, exercises, meals, plans, trainers, testimonials } from "./data/gymData";
import { GymClass, Exercise, Meal, MembershipPlan, Trainer, User } from "./types";
import { useRaceSafeSearch } from "./hooks/useRaceSafeSearch";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ExerciseLibrary } from "./components/ExerciseLibrary";
import { DietSection } from "./components/DietSection";
import { ClassBooking } from "./components/ClassBooking";
import { MembershipPlans } from "./components/MembershipPlans";
import { TrainersSection } from "./components/TrainersSection";
import { AboutSection } from "./components/AboutSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { ExerciseModal } from "./components/ExerciseModal";
import { DietCalculatorModal } from "./components/DietCalculatorModal";
import { BookingModal } from "./components/BookingModal";
import { SearchRaceDemo } from "./components/SearchRaceDemo";
import { AuthModal } from "./components/AuthModal";
import { Toast } from "./components/Toast";

export function App() {
  // Theme state: dark (default) or light
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  // Authentication State from LocalStorage
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem("campusfit_current_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);

  // Dynamic live class capacities
  const [liveClasses, setLiveClasses] = useState<GymClass[]>(initialClasses);
  const [isPolling, setIsPolling] = useState<boolean>(true);

  // User bookings and waitlist states
  const [bookedClassIds, setBookedClassIds] = useState<number[]>(() => {
    return currentUser?.bookedClasses || [];
  });
  const [waitlistedClassIds, setWaitlistedClassIds] = useState<number[]>([]);

  // Next class countdown timer in seconds (starts at 42m 18s = 2538 seconds)
  const [secondsRemaining, setSecondsRemaining] = useState<number>(42 * 60 + 18);

  // Class search query & Race Mode state
  const [classQuery, setClassQuery] = useState<string>("");
  const [safeMode, setSafeMode] = useState<boolean>(true);

  // Modals state
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [isDietCalcOpen, setIsDietCalcOpen] = useState<boolean>(false);
  const [selectedPlan, setSelectedPlan] = useState<MembershipPlan | null>(null);
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null);
  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null);
  const [isVivaModalOpen, setIsVivaModalOpen] = useState<boolean>(false);

  // Toast notification feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  /**
   * Sync booked classes with current user in localStorage whenever bookings change
   */
  const syncUserBookings = (newBookings: number[]) => {
    if (!currentUser) return;
    const updatedUser: User = { ...currentUser, bookedClasses: newBookings };
    setCurrentUser(updatedUser);
    localStorage.setItem("campusfit_current_user", JSON.stringify(updatedUser));

    // Also update in all users list
    try {
      const allUsers: User[] = JSON.parse(localStorage.getItem("campusfit_users") || "[]");
      const updatedList = allUsers.map((u) => (u.id === currentUser.id ? updatedUser : u));
      localStorage.setItem("campusfit_users", JSON.stringify(updatedList));
    } catch {
      // ignore
    }
  };

  /**
   * ============================================================================
   * PROJECT 22 HOOK: useRaceSafeSearch
   * Demonstrates AbortController and effect cleanup cancelling stale out-of-order responses.
   * ============================================================================
   */
  const { results: searchedClasses, loading: searchLoading, networkLogs } = useRaceSafeSearch(
    classQuery,
    liveClasses,
    safeMode
  );

  /**
   * Live capacity polling with proper cleanup
   */
  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setIsPolling(true);
      setLiveClasses((prevClasses) =>
        prevClasses.map((cls) => {
          const change = Math.random() > 0.65 ? 1 : Math.random() < 0.35 ? -1 : 0;
          const newBooked = Math.max(0, Math.min(cls.capacity, cls.booked + change));
          return { ...cls, booked: newBooked };
        })
      );
    }, 5000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  /**
   * Countdown timer with proper cleanup
   */
  useEffect(() => {
    const timerId = window.setInterval(() => {
      setSecondsRemaining((prev) => (prev <= 0 ? 59 * 60 + 59 : prev - 1));
    }, 1000);

    return () => {
      window.clearInterval(timerId);
    };
  }, []);

  /**
   * Toast auto-dismissal
   */
  useEffect(() => {
    if (!toastMessage) return;
    const timeoutId = window.setTimeout(() => {
      setToastMessage(null);
    }, 3500);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [toastMessage]);

  /**
   * Derived state: formatted countdown time
   */
  const formattedCountdown = useMemo(() => {
    const hours = Math.floor(secondsRemaining / 3600);
    const minutes = Math.floor((secondsRemaining % 3600) / 60);
    const seconds = secondsRemaining % 60;
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }, [secondsRemaining]);

  const notify = (msg: string) => {
    setToastMessage(msg);
  };

  // Booking & Waitlist handlers
  const handleBookClass = (cls: GymClass) => {
    const currentClass = liveClasses.find((c) => c.id === cls.id) || cls;
    if (currentClass.booked >= currentClass.capacity) {
      handleJoinWaitlist(cls);
      return;
    }
    const nextBookings = [...bookedClassIds, cls.id];
    setBookedClassIds(nextBookings);
    syncUserBookings(nextBookings);

    setLiveClasses((prev) =>
      prev.map((c) => (c.id === cls.id ? { ...c, booked: Math.min(c.capacity, c.booked + 1) } : c))
    );
    notify(`Spot reserved for ${cls.title} at ${cls.time}! Saved in local storage.`);
  };

  const handleCancelBooking = (classId: number) => {
    const wasBooked = bookedClassIds.includes(classId);
    const wasWaitlisted = waitlistedClassIds.includes(classId);

    const nextBookings = bookedClassIds.filter((id) => id !== classId);
    setBookedClassIds(nextBookings);
    setWaitlistedClassIds((prev) => prev.filter((id) => id !== classId));
    syncUserBookings(nextBookings);

    if (wasBooked) {
      setLiveClasses((prev) =>
        prev.map((c) => (c.id === classId ? { ...c, booked: Math.max(0, c.booked - 1) } : c))
      );
      notify("Booking cancelled. Your spot has been released.");
    } else if (wasWaitlisted) {
      notify("Removed from waitlist queue.");
    }
  };

  const handleJoinWaitlist = (cls: GymClass) => {
    if (waitlistedClassIds.includes(cls.id)) {
      notify("You are already on the waitlist for this class.");
      return;
    }
    setWaitlistedClassIds((prev) => [...prev, cls.id]);
    notify(`Added to waitlist for ${cls.title}. We'll notify you if a spot opens.`);
  };

  // Keystroke race sequence simulation
  const simulationTimerRef = useRef<number[]>([]);
  const triggerSimulatedKeystrokes = () => {
    simulationTimerRef.current.forEach((t) => window.clearTimeout(t));
    simulationTimerRef.current = [];

    notify('Starting rapid typing sequence: "S" -> "St" -> "Str"...');
    setClassQuery("S");

    const t1 = window.setTimeout(() => setClassQuery("St"), 300);
    const t2 = window.setTimeout(() => setClassQuery("Str"), 600);
    simulationTimerRef.current.push(t1, t2);
  };

  return (
    <div className={`campusfit-app-root ${theme}`}>
      {/* Sticky Frosted-Glass Navbar */}
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")}
        onOpenVivaModal={() => setIsVivaModalOpen(true)}
        onOpenJoinModal={() => setSelectedPlan(plans[1])}
        currentUser={currentUser}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
      />

      <main>
        {/* Hero Section */}
        <Hero
          countdownTime={formattedCountdown}
          nextClassName="Strength Lab"
          onStartJourney={() => {
            const el = document.getElementById("membership");
            el?.scrollIntoView({ behavior: "smooth" });
          }}
        />

        {/* Exercise Directory */}
        <ExerciseLibrary
          exercises={exercises}
          onSelectExercise={(ex) => setSelectedExercise(ex)}
        />

        {/* Nutrition & Diet Section */}
        <DietSection
          meals={meals}
          onOpenDietPlan={() => setIsDietCalcOpen(true)}
          onSelectMeal={(m) => setSelectedMeal(m)}
        />

        {/* Class Timetable & Live Booking */}
        <ClassBooking
          classes={searchedClasses}
          loading={searchLoading}
          searchQuery={classQuery}
          onSearchChange={setClassQuery}
          bookedClassIds={bookedClassIds}
          waitlistedClassIds={waitlistedClassIds}
          onBookClass={handleBookClass}
          onCancelBooking={handleCancelBooking}
          onJoinWaitlist={handleJoinWaitlist}
          countdownDisplay={formattedCountdown}
          isPolling={isPolling}
          onOpenVivaLab={() => setIsVivaModalOpen(true)}
        />

        {/* Membership Pricing Cards */}
        <MembershipPlans
          plans={plans}
          onSelectPlan={(p) => setSelectedPlan(p)}
        />

        {/* Certified Trainers */}
        <TrainersSection
          trainers={trainers}
          onBookTrainer={(t) => setSelectedTrainer(t)}
        />

        {/* Why CampusFit / About */}
        <AboutSection />

        {/* Transformations & Testimonials */}
        <TestimonialsSection testimonials={testimonials} />

        {/* Contact & Map */}
        <ContactSection
          onSendMessage={(name) => notify(`Thank you ${name}! Coach consultation inquiry received.`)}
        />
      </main>

      {/* Footer */}
      <Footer onOpenVivaModal={() => setIsVivaModalOpen(true)} />

      {/* Modals */}
      <ExerciseModal
        exercise={selectedExercise}
        onClose={() => setSelectedExercise(null)}
        onAddToWorkout={(ex) => notify(`${ex.name} added to your active routine!`)}
      />

      <DietCalculatorModal
        isOpen={isDietCalcOpen}
        onClose={() => setIsDietCalcOpen(false)}
        onPlanGenerated={(summary) => notify(summary)}
      />

      <BookingModal
        plan={selectedPlan}
        trainer={selectedTrainer}
        meal={selectedMeal}
        onClose={() => {
          setSelectedPlan(null);
          setSelectedTrainer(null);
          setSelectedMeal(null);
        }}
        onConfirm={(msg) => notify(msg)}
      />

      <SearchRaceDemo
        isOpen={isVivaModalOpen}
        onClose={() => setIsVivaModalOpen(false)}
        safeMode={safeMode}
        onToggleSafeMode={setSafeMode}
        networkLogs={networkLogs}
        onTriggerSimulatedKeystrokes={triggerSimulatedKeystrokes}
      />

      {/* LocalStorage Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        currentUser={currentUser}
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          if (user.bookedClasses) setBookedClassIds(user.bookedClasses);
          notify(`Welcome back, ${user.name}! Authenticated via localStorage.`);
        }}
        onLogout={() => {
          setCurrentUser(null);
          notify("Logged out successfully.");
        }}
      />

      {/* Active Toast Notification */}
      <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
    </div>
  );
}

export default App;
