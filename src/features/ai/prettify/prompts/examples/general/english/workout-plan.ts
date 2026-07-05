export const instructions = `
- 🔴 CRITICAL: Structure the document as a Workout Plan or Fitness Routine.
- Use Level 1 for the Plan Name.
- Use Level 2 for specific Days, Weeks, or Muscle Groups (e.g., "Monday: Push Day", "Phase 1").
- List exercises under each day using \`numberedItems\`. Format them as: "**Exercise Name:** Sets x Reps - Notes".
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "4-Day Upper/Lower Split Routine"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Overview"
  },
  {
    "type": "paragraph",
    "text": "This plan is designed for hypertrophy, alternating between upper body and lower body focus. Rest times should be 60-90 seconds between sets.\n\n---"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Monday: Upper Body Push/Pull"
  },
  {
    "type": "numbered_list_item",
    "text": "**Barbell Bench Press:** 4 x 8-10 - Focus on slow eccentric motion."
  },
  {
    "type": "numbered_list_item",
    "text": "**Lat Pulldown:** 3 x 10-12 - Keep chest up and pull to the upper chest."
  },
  {
    "type": "numbered_list_item",
    "text": "**Overhead Dumbbell Press:** 3 x 8-10"
  },
  {
    "type": "numbered_list_item",
    "text": "**Cable Rows:** 3 x 12 - Squeeze shoulder blades together."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Tuesday: Lower Body Strength"
  },
  {
    "type": "numbered_list_item",
    "text": "**Barbell Back Squat:** 4 x 5-8 - Heavy compound movement."
  },
  {
    "type": "numbered_list_item",
    "text": "**Romanian Deadlifts (RDL):** 3 x 10"
  },
  {
    "type": "numbered_list_item",
    "text": "**Leg Press:** 3 x 12"
  },
  {
    "type": "numbered_list_item",
    "text": "**Calf Raises:** 4 x 15-20"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Wednesday: Active Recovery"
  },
  {
    "type": "paragraph",
    "text": "Light cardio for 30 minutes or mobility work/stretching."
  }
];

