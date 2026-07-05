export const instructions = `
- 🔴 CRITICAL: Structure the document as a research proposal.
- Use Level 1 for the Project Title.
- Use Level 2 for Background, Objectives, Methodology, and Timeline.
- Use numberedItems for the timeline or phases.
- Bold the names of analytical techniques or software used.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Research Proposal: Microplastics in Local Waterways"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Project Details"
  },
  {
    "type": "bullet_list_item",
    "text": "**Principal Investigator:** Emma Watson"
  },
  {
    "type": "bullet_list_item",
    "text": "Department:** Environmental Science"
  },
  {
    "type": "bullet_list_item",
    "text": "**Requested Funding:** $2,500"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Background & Rationale"
  },
  {
    "type": "paragraph",
    "text": "Microplastics have become a pervasive environmental contaminant. While oceanic microplastics are heavily researched, local freshwater systems, specifically the XYZ River, have not been adequately tested."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Research Objectives"
  },
  {
    "type": "bullet_list_item",
    "text": "Quantify microplastic concentration across 5 sites along the XYZ River."
  },
  {
    "type": "bullet_list_item",
    "text": "Identify the primary polymer types using **FTIR spectroscopy**."
  },
  {
    "type": "bullet_list_item",
    "text": "Determine the correlation between proximity to wastewater treatment plants and plastic density."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Proposed Methodology"
  },
  {
    "type": "paragraph",
    "text": "Water samples will be collected using a neuston net. In the lab, samples will undergo wet peroxide oxidation to remove organic matter, followed by vacuum filtration."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Project Timeline"
  },
  {
    "type": "numbered_list_item",
    "text": "**September:** Site selection and sample collection."
  },
  {
    "type": "numbered_list_item",
    "text": "**October-November:** Laboratory processing and **FTIR** analysis."
  },
  {
    "type": "numbered_list_item",
    "text": "**December:** Data synthesis using **RStudio** and final report drafting."
  }
];