export const instructions = `
- 🔴 CRITICAL: Structure the document as a research proposal.
- Use Level 1 for the Project Title.
- Use Level 2 for Background, Objectives, Methodology, and Timeline.
- Use numberedItems for the timeline or phases.
- Bold the names of analytical techniques or software used.
- Do not use any emojis.
`;

export const example = [
  { "heading": "Research Proposal: Microplastics in Local Waterways", "level": 1 },
  { "heading": "Project Details", "level": 2, "bulletItems": ["**Principal Investigator:** Emma Watson", "**Department:** Environmental Science", "**Requested Funding:** $2,500"] },
  { "heading": "Background & Rationale", "level": 2, "content": "Microplastics have become a pervasive environmental contaminant. While oceanic microplastics are heavily researched, local freshwater systems, specifically the XYZ River, have not been adequately tested." },
  { "heading": "Research Objectives", "level": 2, "bulletItems": ["Quantify microplastic concentration across 5 sites along the XYZ River.", "Identify the primary polymer types using **FTIR spectroscopy**.", "Determine the correlation between proximity to wastewater treatment plants and plastic density."] },
  { "heading": "Proposed Methodology", "level": 2, "content": "Water samples will be collected using a neuston net. In the lab, samples will undergo wet peroxide oxidation to remove organic matter, followed by vacuum filtration." },
  { "heading": "Project Timeline", "level": 2, "numberedItems": ["1. **September:** Site selection and sample collection.", "2. **October-November:** Laboratory processing and **FTIR** analysis.", "3. **December:** Data synthesis using **RStudio** and final report drafting."] }
];