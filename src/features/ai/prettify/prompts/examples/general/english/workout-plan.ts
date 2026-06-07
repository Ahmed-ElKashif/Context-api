export const instructions = `
- 🔴 CRITICAL: Structure the document as a Workout Plan or Fitness Routine.
- Use Level 1 for the Plan Name.
- Use Level 2 for specific Days, Weeks, or Muscle Groups (e.g., "Monday: Push Day", "Phase 1").
- List exercises under each day using \`numberedItems\`. Format them as: "**Exercise Name:** Sets x Reps - Notes".
- Do not use any emojis.
`;

export const example = [
  {
    "heading": "4-Day Upper/Lower Split Routine",
    "level": 1
  },
  {
    "heading": "Overview",
    "level": 2,
    "content": "This plan is designed for hypertrophy, alternating between upper body and lower body focus. Rest times should be 60-90 seconds between sets.\n\n---"
  },
  {
    "heading": "Monday: Upper Body Push/Pull",
    "level": 2,
    "numberedItems": [
      "1. **Barbell Bench Press:** 4 x 8-10 - Focus on slow eccentric motion.",
      "2. **Lat Pulldown:** 3 x 10-12 - Keep chest up and pull to the upper chest.",
      "3. **Overhead Dumbbell Press:** 3 x 8-10",
      "4. **Cable Rows:** 3 x 12 - Squeeze shoulder blades together."
    ]
  },
  {
    "heading": "Tuesday: Lower Body Strength",
    "level": 2,
    "numberedItems": [
      "1. **Barbell Back Squat:** 4 x 5-8 - Heavy compound movement.",
      "2. **Romanian Deadlifts (RDL):** 3 x 10",
      "3. **Leg Press:** 3 x 12",
      "4. **Calf Raises:** 4 x 15-20"
    ]
  },
  {
    "heading": "Wednesday: Active Recovery",
    "level": 2,
    "content": "Light cardio for 30 minutes or mobility work/stretching."
  }
];

