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
    "heading": "CS 401: Advanced Data Structures",
    "level": 1
  },
  {
    "heading": "Course Information",
    "level": 2,
    "bulletItems": [
      "**Instructor:** Dr. Alan Turing",
      "**Office Hours:** Mon/Wed 2:00 PM - 4:00 PM",
      "**Location:** Turing Hall, Room 101"
    ]
  },
  {
    "heading": "Course Objectives",
    "level": 2,
    "content": "By the end of this course, students will be able to implement complex data structures such as **B-Trees**, **Graph algorithms**, and **Hash Maps** from scratch.\n\n---"
  },
  {
    "heading": "Required Materials",
    "level": 2,
    "bulletItems": [
      "**Introduction to Algorithms, 3rd Edition** (Cormen, et al.)",
      "A personal laptop capable of running C++17 compilers"
    ]
  },
  {
    "heading": "Grading Scale",
    "level": 2,
    "content": "| Assessment | Weight |\n| --- | --- |\n| Midterm Exam | 30% |\n| Final Exam | 40% |\n| Homework Assignments | 30% |"
  },
  {
    "heading": "Course Schedule",
    "level": 2,
    "numberedItems": [
      "1. Week 1: Algorithm Analysis & Asymptotic Notation",
      "2. Week 2: Divide and Conquer Algorithms",
      "3. Week 3: Binary Search Trees & Red-Black Trees",
      "4. Week 4: Hashing & Collision Resolution"
    ]
  }
];

