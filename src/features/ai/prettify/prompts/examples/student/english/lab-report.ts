export const instructions = `
- 🔴 CRITICAL: Structure the document as a scientific lab report.
- Use Level 1 for the Experiment Title.
- Use Level 2 for standard sections: Abstract, Introduction, Materials, Methodology, Results, and Conclusion.
- Use bullet points for materials and numbered lists for procedures.
- Highlight key findings in bold.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Experiment 4: Determining the Acceleration Due to Gravity"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Lab Details"
  },
  {
    "type": "bullet_list_item",
    "text": "Course:** Physics 101 Lab"
  },
  {
    "type": "bullet_list_item",
    "text": "**Lab Partners:** Sarah Jenkins, Mark Lee"
  },
  {
    "type": "bullet_list_item",
    "text": "Date Performed:** October 3, 2026"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Abstract"
  },
  {
    "type": "paragraph",
    "text": "This experiment aimed to determine the acceleration due to gravity (g) using a simple pendulum. By varying the length of the pendulum and measuring the period of oscillation, we calculated an average value of **9.78 m/s²**, yielding a 0.2% error compared to the accepted value."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Materials"
  },
  {
    "type": "bullet_list_item",
    "text": "Pendulum bob (50g)"
  },
  {
    "type": "bullet_list_item",
    "text": "Inelastic string"
  },
  {
    "type": "bullet_list_item",
    "text": "Digital stopwatch (±0.01s precision)"
  },
  {
    "type": "bullet_list_item",
    "text": "Meter stick"
  },
  {
    "type": "bullet_list_item",
    "text": "Protractor"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Methodology"
  },
  {
    "type": "numbered_list_item",
    "text": "Measure the length of the string from the pivot to the center of mass of the bob."
  },
  {
    "type": "numbered_list_item",
    "text": "Displace the pendulum by exactly 10 degrees using the protractor."
  },
  {
    "type": "numbered_list_item",
    "text": "Release the bob and record the time for 10 complete oscillations."
  },
  {
    "type": "numbered_list_item",
    "text": "Repeat steps 1-3 for five different string lengths."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Results & Discussion"
  },
  {
    "type": "paragraph",
    "text": "The data revealed a linear relationship between the square of the period (T²) and the length (L). The slope of our best-fit line was 4.02 s²/m.\n\n> **Note:** Air resistance and friction at the pivot point were considered negligible but likely contributed to the minor 0.2% discrepancy."
  }
];