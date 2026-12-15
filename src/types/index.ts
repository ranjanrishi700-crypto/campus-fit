export interface GymClass {
  id: number;
  title: string;
  coach: string;
  time: string;
  duration: string;
  category: "Strength" | "HIIT" | "Yoga" | "Boxing" | "Functional" | "Spin" | "Recovery";
  level: "Beginner" | "Intermediate" | "Advanced" | "All levels";
  capacity: number;
  booked: number;
  intensity: "Low" | "Medium" | "High" | "Extreme";
  room: string;
  description: string;
}

export interface Exercise {
  id: string;
  name: string;
  category: "Chest" | "Back" | "Legs" | "Shoulders" | "Arms" | "Core" | "Cardio" | "Functional";
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  targetMuscles: string;
  description: string;
  tips: string[];
  setsReps: string;
  image: string;
}

export interface Meal {
  id: string;
  name: string;
  category: "Muscle Gain" | "Fat Loss" | "Maintenance" | "High Protein" | "Indian-Friendly";
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  description: string;
  ingredients: string;
  image: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  tagline: string;
  price: string;
  period: string;
  featured: boolean;
  popularBadge?: string;
  features: string[];
}

export interface Trainer {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  certifications: string;
  bio: string;
  image: string;
  quote: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  achievement: string;
  rating: number;
  avatar: string;
}

export interface NetworkLog {
  id: number;
  query: string;
  delay: number;
  status: "pending" | "resolved" | "aborted" | "stale-overwritten";
  timestamp: string;
  responsePreview: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  studentId?: string;
  membershipTier?: string;
  goal?: string;
  joinedDate: string;
  bookedClasses: number[];
}
