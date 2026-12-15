import { GymClass, Exercise, Meal, MembershipPlan, Trainer, Testimonial } from "../types";

export const initialClasses: GymClass[] = [
  {
    id: 1,
    title: "Strength Lab",
    coach: "Maya Chen",
    time: "06:30 AM",
    duration: "50 min",
    category: "Strength",
    level: "All levels",
    capacity: 24,
    booked: 19,
    intensity: "High",
    room: "Iron Rig Zone A",
    description: "Compound barbell lifts combined with heavy dumbbell accessory movements for hypertrophy and raw power."
  },
  {
    id: 2,
    title: "HIIT Burn Matrix",
    coach: "Arjun Mehta",
    time: "08:00 AM",
    duration: "45 min",
    category: "HIIT",
    level: "Intermediate",
    capacity: 20,
    booked: 20, // Full class to demonstrate waitlist!
    intensity: "Extreme",
    room: "Athletic Arena 2",
    description: "Fast-paced intervals using skiergs, rowers, assault bikes, and bodyweight plyometrics to ignite metabolic burn."
  },
  {
    id: 3,
    title: "Power Vinyasa Yoga",
    coach: "Priya Shah",
    time: "06:00 PM",
    duration: "60 min",
    category: "Yoga",
    level: "Beginner",
    capacity: 18,
    booked: 11,
    intensity: "Medium",
    room: "Mind & Body Studio",
    description: "Dynamic fluid sequencing focusing on hip opening, core balance, hamstring mobility, and conscious breathing."
  },
  {
    id: 4,
    title: "Boxing Basics & Combos",
    coach: "Rohan Singh",
    time: "07:15 PM",
    duration: "50 min",
    category: "Boxing",
    level: "All levels",
    capacity: 16,
    booked: 14,
    intensity: "High",
    room: "Combat Ring B",
    description: "Footwork drills, heavy bag punching mechanics, speed combinations, and high-energy core conditioning."
  },
  {
    id: 5,
    title: "Functional Flow & Mobility",
    coach: "Nia Williams",
    time: "08:15 PM",
    duration: "45 min",
    category: "Functional",
    level: "Intermediate",
    capacity: 22,
    booked: 10,
    intensity: "Medium",
    room: "Turf Zone 1",
    description: "Kettlebell swings, sled pushes, battle rope waves, and multi-planar movements for joint longevity."
  },
  {
    id: 6,
    title: "Velocity Spin & Sprint",
    coach: "Arjun Mehta",
    time: "05:30 PM",
    duration: "45 min",
    category: "Spin",
    level: "Intermediate",
    capacity: 25,
    booked: 22,
    intensity: "High",
    room: "Cycle Amphitheater",
    description: "Rhythm-driven cycling with resistance hill climbs, anaerobic sprints, and biometric heart-rate tracking."
  },
  {
    id: 7,
    title: "Hypertrophy Bench & Upper",
    coach: "Maya Chen",
    time: "11:00 AM",
    duration: "55 min",
    category: "Strength",
    level: "Advanced",
    capacity: 16,
    booked: 16, // Full class for waitlist test
    intensity: "High",
    room: "Iron Rig Zone B",
    description: "Targeted pectoral, deltoid, and upper back work with pause-reps and mechanical drop sets."
  },
  {
    id: 8,
    title: "Active Recovery & Foam Rolling",
    coach: "Priya Shah",
    time: "04:30 PM",
    duration: "40 min",
    category: "Recovery",
    level: "All levels",
    capacity: 20,
    booked: 8,
    intensity: "Low",
    room: "Mobility Lab",
    description: "Myofascial release techniques, decompression stretches, and breathing drills for sore muscles."
  }
];

export const exercises: Exercise[] = [
  {
    id: "ex-1",
    name: "Barbell Back Squat",
    category: "Legs",
    difficulty: "Intermediate",
    targetMuscles: "Quadriceps, Glutes, Hamstrings, Spinal Erectors",
    description: "The gold standard lower-body compound lift for developing functional strength and leg mass.",
    tips: [
      "Brace core tightly and unrack with a solid upper back shelf",
      "Break at hips and knees simultaneously while keeping chest up",
      "Drive knees slightly outward tracking over mid-foot",
      "Hit parallel or deeper before driving through midfoot"
    ],
    setsReps: "4 sets × 6-8 reps",
    image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "ex-2",
    name: "Flat Barbell Bench Press",
    category: "Chest",
    difficulty: "Intermediate",
    targetMuscles: "Pectoralis Major, Anterior Deltoids, Triceps",
    description: "Primary horizontal push movement to build upper-body pressing horsepower and dense chest volume.",
    tips: [
      "Set shoulder blades retracted and depressed into the bench",
      "Maintain a 5-point contact: head, shoulders, glutes, and both feet",
      "Lower bar under control towards lower sternum",
      "Press explosively without flaring elbows past 75 degrees"
    ],
    setsReps: "4 sets × 8-10 reps",
    image: "https://images.unsplash.com/photo-1534367610401-9f5ed68180aa?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "ex-3",
    name: "Conventional Deadlift",
    category: "Back",
    difficulty: "Advanced",
    targetMuscles: "Hamstrings, Gluteus Maximus, Lats, Trapezius, Lower Back",
    description: "Comprehensive posterior-chain power movement that strengthens hips, back, and total body resilience.",
    tips: [
      "Bar positioned directly over midfoot with shins touching the bar",
      "Engage lats by pulling slack out of the barbell before lifting",
      "Push the floor away through feet rather than yanking with arms",
      "Lock out by squeezing glutes at the top without hyperextending"
    ],
    setsReps: "3 sets × 5 reps",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "ex-4",
    name: "Dumbbell Overhead Shoulder Press",
    category: "Shoulders",
    difficulty: "Beginner",
    targetMuscles: "Anterior & Lateral Deltoids, Upper Traps, Triceps",
    description: "Vertical pressing movement that builds boulder shoulders with joint-friendly natural dumbbell paths.",
    tips: [
      "Keep core braced and ribs tucked downwards",
      "Press upward in a slight inward arc without clanging dumbbells",
      "Lower slowly to chin/ear level for a full stretch",
      "Avoid excessive lower back arching"
    ],
    setsReps: "3 sets × 10-12 reps",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "ex-5",
    name: "Standing Cable Biceps Curl",
    category: "Arms",
    difficulty: "Beginner",
    targetMuscles: "Biceps Brachii, Brachialis, Forearm Flexors",
    description: "Continuous tension cable isolation movement for developing peaked biceps and sleeve-filling arms.",
    tips: [
      "Pin elbows against ribcage and do not swing upper body",
      "Squeeze peak contraction for a full 1-second pause",
      "Take 3 seconds on the lowering negative portion"
    ],
    setsReps: "3 sets × 12-15 reps",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "ex-6",
    name: "Hanging Leg & Knee Raises",
    category: "Core",
    difficulty: "Intermediate",
    targetMuscles: "Rectus Abdominis, Hip Flexors, Obliques",
    description: "High-level gymnastic core movement that fires lower abs without compressive spinal strain.",
    tips: [
      "Hang from pull-up bar with engaged active shoulders",
      "Tilt pelvis posteriorly to initiate the abdominal crunch",
      "Control the descent to eliminate pendulum momentum"
    ],
    setsReps: "3 sets × 12-15 reps",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "ex-7",
    name: "Battle Ropes Slam & Waves",
    category: "Cardio",
    difficulty: "Intermediate",
    targetMuscles: "Shoulders, Lats, Core, Cardiovascular System",
    description: "High-octane conditioning exercise that torches calories and enhances anaerobic work capacity.",
    tips: [
      "Maintain an athletic quarter-squat stance",
      "Alternate waves rapidly with wrist snapping motion",
      "Drive power from the hips and core through the arms"
    ],
    setsReps: "5 rounds × 30s ON / 30s OFF",
    image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "ex-8",
    name: "Heavy Sled Push & Pull",
    category: "Functional",
    difficulty: "All levels" as any,
    targetMuscles: "Quads, Calves, Core, Grip, Posterior Chain",
    description: "Low-impact, high-intensity functional movement building unbreakable lower body drive and athletic stamina.",
    tips: [
      "Maintain a rigid spine at approximately a 45-degree angle",
      "Drive balls of the feet deeply into the turf",
      "Keep arms locked or firmly positioned against uprights"
    ],
    setsReps: "6 lengths × 20 meters",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=900&q=85"
  }
];

export const meals: Meal[] = [
  {
    id: "meal-1",
    name: "Desi High-Protein Chicken Bowl",
    category: "High Protein",
    calories: 680,
    protein: 52,
    carbs: 64,
    fats: 18,
    description: "Grilled spiced chicken breast strips over cumin basmati rice, steamed spinach, roasted chickpea crunch, and light mint-yogurt dressing.",
    ingredients: "220g Chicken breast, 150g Jeera rice, 100g spinach, 40g roasted chana, Greek yogurt mint sauce.",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "meal-2",
    name: "Paneer & Soya Power Tikka Bowl",
    category: "Indian-Friendly",
    calories: 620,
    protein: 44,
    carbs: 55,
    fats: 22,
    description: "Charred low-fat cottage cheese cubes and spiced soya chunks served with turmeric quinoa, cucumber raita, and sautéed capsicums.",
    ingredients: "150g Low-fat paneer, 50g soya chunks (dry weight), 120g quinoa, bell peppers, low-fat curd.",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "meal-3",
    name: "Campus Muscle Oatmeal Shake",
    category: "Muscle Gain",
    calories: 780,
    protein: 48,
    carbs: 96,
    fats: 22,
    description: "Mass-building breakfast shake with rolled oats, ripe banana, creamy peanut butter, chia seeds, and whey isolate protein.",
    ingredients: "90g Rolled oats, 1 banana, 2 tbsp natural peanut butter, 1 scoop whey protein, 300ml milk.",
    image: "https://images.unsplash.com/photo-1517673400267-0251440c45dc?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "meal-4",
    name: "Lean Shred Grilled Fish & Greens",
    category: "Fat Loss",
    calories: 440,
    protein: 46,
    carbs: 22,
    fats: 12,
    description: "Tandoori seasoned river sole fillet with charred broccoli, lemon-zest asparagus, and spiced sweet potato mash.",
    ingredients: "200g White fish fillet, 150g steamed broccoli, 80g roasted sweet potato, lemon dressing.",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "meal-5",
    name: "Mediterranean Protein Wrap",
    category: "Maintenance",
    calories: 540,
    protein: 38,
    carbs: 52,
    fats: 16,
    description: "Whole wheat multi-grain roti loaded with spiced chicken, crisp purple cabbage, olives, and garlic hummus.",
    ingredients: "Whole wheat wrap, 150g grilled chicken, shredded vegetables, 2 tbsp tahini-hummus.",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: "meal-6",
    name: "Moong Dal Sprouts & Egg Salad",
    category: "Indian-Friendly",
    calories: 410,
    protein: 35,
    carbs: 34,
    fats: 11,
    description: "Lightly steamed sprouted moong lentils tossed with boiled egg whites, diced tomatoes, chaat masala, and pomegranate seeds.",
    ingredients: "150g Sprouted green gram, 4 boiled egg whites, chaat masala, lemon juice, diced onions & tomatoes.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=85"
  }
];

export const plans: MembershipPlan[] = [
  {
    id: "starter",
    name: "STARTER",
    tagline: "Essential gym floor access for independent lifters.",
    price: "?999",
    period: "/month",
    featured: false,
    features: [
      "Full gym floor & free weights access",
      "Standard locker & shower facilities",
      "Digital workout library access",
      "Single guest pass per month",
      "CampusFit community WhatsApp group",
      "Pay-per-class access (?150/session)"
    ]
  },
  {
    id: "pro",
    name: "PRO",
    tagline: "The optimal performance package for student athletes.",
    price: "?1,799",
    period: "/month",
    featured: true,
    popularBadge: "MOST POPULAR",
    features: [
      "24/7 biometric keycard facility access",
      "Unlimited group fitness & HIIT classes",
      "Personalized nutrition & macro tracker",
      "Bi-weekly trainer fitness assessment",
      "Full locker room & sauna privileges",
      "Discounts at campus health cafe"
    ]
  },
  {
    id: "elite",
    name: "ELITE",
    tagline: "Total transformation with dedicated personal coaching.",
    price: "?2,999",
    period: "/month",
    featured: false,
    features: [
      "All PRO tier benefits included",
      "4 One-on-one personal training sessions",
      "Custom 12-week periodized meal plan",
      "VIP priority class booking reservation",
      "Body composition scan (InBody 570)",
      "Exclusive athlete gear & shaker bottle"
    ]
  }
];

export const trainers: Trainer[] = [
  {
    id: "trainer-1",
    name: "Maya Chen",
    specialty: "Powerlifting & Hypertrophy",
    experience: "7+ Years Coaching",
    certifications: "CSCS, USAW Level 2",
    bio: "Former national weightlifting competitor specializing in biomechanics, barbell movement optimization, and safe strength progression.",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=700&q=85",
    quote: "Form precedes weight. Master the movement, and the PRs will follow naturally."
  },
  {
    id: "trainer-2",
    name: "Arjun Mehta",
    specialty: "High-Intensity Conditioning",
    experience: "6+ Years Coaching",
    certifications: "ACE-CPT, F45 Head Trainer",
    bio: "Endurance enthusiast and metabolic conditioning specialist dedicated to helping students crush limits and increase cardiovascular power.",
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=700&q=85",
    quote: "Your mindset will quit ten times before your heart and legs do. Push through."
  },
  {
    id: "trainer-3",
    name: "Priya Shah",
    specialty: "Mobility & Structural Recovery",
    experience: "8+ Years Coaching",
    certifications: "RYT-500, FRC Mobility Specialist",
    bio: "Integrates functional range conditioning with mindful breathing to build bulletproof joints, fix desk posture, and release tension.",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=700&q=85",
    quote: "True strength is worthless without mobility and restorative balance."
  },
  {
    id: "trainer-4",
    name: "Rohan Singh",
    specialty: "Boxing & Combat Conditioning",
    experience: "5+ Years Coaching",
    certifications: "WBC Boxing Trainer, ISSA-CFT",
    bio: "Brings combat precision, explosive footwork drills, and relentless core training to empower students with confidence and stamina.",
    image: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=700&q=85",
    quote: "Speed beats power, but precision beats everything. Keep hands up, chin down."
  }
];

export const testimonials: Testimonial[] = [
  {
    id: "test-1",
    name: "Kabir S.",
    role: "Computer Science Undergraduate",
    achievement: "Added 12kg to Squat & Bench in 10 Weeks",
    quote: "Balancing coding assignments and exams used to ruin my health. The 24/7 access and structured Strength Lab classes gave me a routine that kept my energy high throughout finals.",
    rating: 5,
    avatar: "KS"
  },
  {
    id: "test-2",
    name: "Ananya R.",
    role: "Architecture Student",
    achievement: "Lost 8kg & Fixed Chronic Desk Slouch",
    quote: "The Indian-friendly meal plans and Priya's mobility sessions completely relieved my lower back stiffness from sitting long hours at the drafting table. Best campus decision I've made.",
    rating: 5,
    avatar: "AR"
  },
  {
    id: "test-3",
    name: "Dev Patel",
    role: "Business Management Athlete",
    achievement: "Completed First Half-Marathon with Arjun's HIIT",
    quote: "CampusFit doesn't feel like a stuffy basement gym. It's clean, modern, and has commercial-grade Eleiko plates and assault bikes. The trainers genuinely coach your form.",
    rating: 5,
    avatar: "DP"
  }
];
