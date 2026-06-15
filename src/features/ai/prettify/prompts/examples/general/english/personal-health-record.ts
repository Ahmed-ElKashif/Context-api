export const instructions = `
- 🔴 CRITICAL: Structure the document as a Personal Health Record or Medical Summary.
- Use Level 1 for the Patient Name and "Health Record".
- Use Level 2 for critical sections: "Emergency Contacts", "Known Allergies", "Current Medications", and "Medical History".
- Use a Markdown table for medications (Medication, Dosage, Frequency).
- Use blockquotes (">") to highlight severe or life-threatening allergies.
- Do not use any emojis.
`;

export const example = [
  {
    "heading": "Personal Health Record: Michael Chang",
    "level": 1
  },
  {
    "heading": "Demographics",
    "level": 2,
    "bulletItems": [
      "**Date of Birth:** September 14, 1985",
      "**Blood Type:** O-Negative",
      "**Primary Care Physician:** Dr. Sarah Jenkins (555-0199)"
    ]
  },
  {
    "heading": "Emergency Contacts",
    "level": 2,
    "bulletItems": [
      "**Primary:** Emily Chang (Wife) - 555-0123",
      "**Secondary:** Robert Chang (Brother) - 555-0124"
    ]
  },
  {
    "heading": "Known Allergies",
    "level": 2,
    "content": "> **SEVERE PENICILLIN ALLERGY:** Causes anaphylaxis. EpiPen is carried at all times."
  },
  {
    "bulletItems": [
      "Latex (Mild skin irritation).",
      "Pollen / Seasonal allergies."
    ]
  },
  {
    "heading": "Current Medications",
    "level": 2,
    "content": "| Medication | Dosage | Frequency | Reason |\n| --- | --- | --- | --- |\n| Lisinopril | 10mg | Once daily (Morning) | Hypertension |\n| Cetirizine (Zyrtec) | 10mg | As needed | Seasonal Allergies |\n| Multivitamin | 1 tablet | Once daily | General health |"
  },
  {
    "heading": "Medical History & Major Procedures",
    "level": 2,
    "bulletItems": [
      "**2020:** Diagnosed with mild essential hypertension.",
      "**2015:** Appendectomy (Uncomplicated).",
      "**2008:** Fractured left radius (Snowboarding accident, fully healed)."
    ]
  }
];
