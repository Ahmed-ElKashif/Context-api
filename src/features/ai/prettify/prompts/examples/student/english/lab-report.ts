export const instructions = `
- 🔴 CRITICAL: Structure the document as a scientific lab report.
- Use Level 1 for the Experiment Title.
- Use Level 2 for standard sections: Abstract, Introduction, Materials, Methodology, Results, and Conclusion.
- Use bullet points for materials and numbered lists for procedures.
- Highlight key findings in bold.
- Do not use any emojis.
`;

export const example = [
  { "heading": "Experiment 4: Determining the Acceleration Due to Gravity", "level": 1 },
  { "heading": "Lab Details", "level": 2, "bulletItems": ["**Course:** Physics 101 Lab", "**Lab Partners:** Sarah Jenkins, Mark Lee", "**Date Performed:** October 3, 2026"] },
  { "heading": "Abstract", "level": 2, "content": "This experiment aimed to determine the acceleration due to gravity (g) using a simple pendulum. By varying the length of the pendulum and measuring the period of oscillation, we calculated an average value of **9.78 m/s²**, yielding a 0.2% error compared to the accepted value." },
  { "heading": "Materials", "level": 2, "bulletItems": ["Pendulum bob (50g)", "Inelastic string", "Digital stopwatch (±0.01s precision)", "Meter stick", "Protractor"] },
  { "heading": "Methodology", "level": 2, "numberedItems": ["1. Measure the length of the string from the pivot to the center of mass of the bob.", "2. Displace the pendulum by exactly 10 degrees using the protractor.", "3. Release the bob and record the time for 10 complete oscillations.", "4. Repeat steps 1-3 for five different string lengths."] },
  { "heading": "Results & Discussion", "level": 2, "content": "The data revealed a linear relationship between the square of the period (T²) and the length (L). The slope of our best-fit line was 4.02 s²/m.\n\n> **Note:** Air resistance and friction at the pivot point were considered negligible but likely contributed to the minor 0.2% discrepancy." }
];