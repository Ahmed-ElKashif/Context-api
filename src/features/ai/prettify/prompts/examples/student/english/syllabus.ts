export const instructions = `
- 🔴 CRITICAL: Structure the document as a formal academic Syllabus.
- Use Level 1 for the Course Name.
- Use Level 2 for major sections like Course Information, Objectives, Grading Scale, Schedule, and Materials.
- Group required reading or materials in \`bulletItems\` and bold the titles.
- Use a Markdown table for the Grading Scale.
- Format the course schedule using \`numberedItems\` with dates or weeks explicitly stated.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "CS 401: Advanced Data Structures"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Course Information"
  },
  {
    "type": "bullet_list_item",
    "text": "**Instructor:** Dr. Alan Turing"
  },
  {
    "type": "bullet_list_item",
    "text": "**Office Hours:** Mon/Wed 2:00 PM - 4:00 PM"
  },
  {
    "type": "bullet_list_item",
    "text": "**Location:** Turing Hall, Room 101"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Course Objectives"
  },
  {
    "type": "paragraph",
    "text": "By the end of this course, students will be able to implement complex data structures such as **B-Trees**, **Graph algorithms**, and **Hash Maps** from scratch.\n\n---"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Required Materials"
  },
  {
    "type": "bullet_list_item",
    "text": "**Introduction to Algorithms, 3rd Edition** (Cormen, et al.)"
  },
  {
    "type": "bullet_list_item",
    "text": "A personal laptop capable of running C++17 compilers"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Grading Scale"
  },
  {
    "type": "table",
    "headers": [
      "Assessment",
      "Weight"
    ],
    "rows": [
      [
        "Midterm Exam",
        "30%"
      ],
      [
        "Final Exam",
        "40%"
      ],
      [
        "Homework Assignments",
        "30%"
      ]
    ]
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Course Schedule"
  },
  {
    "type": "numbered_list_item",
    "text": "Week 1: Algorithm Analysis & Asymptotic Notation"
  },
  {
    "type": "numbered_list_item",
    "text": "Week 2: Divide and Conquer Algorithms"
  },
  {
    "type": "numbered_list_item",
    "text": "Week 3: Binary Search Trees & Red-Black Trees"
  },
  {
    "type": "numbered_list_item",
    "text": "Week 4: Hashing & Collision Resolution"
  }
];

