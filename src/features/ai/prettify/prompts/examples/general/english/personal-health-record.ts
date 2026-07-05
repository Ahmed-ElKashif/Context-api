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
    "type": "heading",
    "level": 1,
    "text": "Personal Health Record: Michael Chang"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Demographics"
  },
  {
    "type": "bullet_list_item",
    "text": "Date of Birth:** September 14, 1985"
  },
  {
    "type": "bullet_list_item",
    "text": "Blood Type:** O-Negative"
  },
  {
    "type": "bullet_list_item",
    "text": "**Primary Care Physician:** Dr. Sarah Jenkins (555-0199)"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Emergency Contacts"
  },
  {
    "type": "bullet_list_item",
    "text": "**Primary:** Emily Chang (Wife) - 555-0123"
  },
  {
    "type": "bullet_list_item",
    "text": "**Secondary:** Robert Chang (Brother) - 555-0124"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Known Allergies"
  },
  {
    "type": "quote",
    "text": "**SEVERE PENICILLIN ALLERGY:** Causes anaphylaxis. EpiPen is carried at all times."
  },
  {
    "type": "bullet_list_item",
    "text": "Latex (Mild skin irritation)."
  },
  {
    "type": "bullet_list_item",
    "text": "Pollen / Seasonal allergies."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Current Medications"
  },
  {
    "type": "table",
    "headers": [
      "Medication",
      "Dosage",
      "Frequency",
      "Reason"
    ],
    "rows": [
      [
        "Lisinopril",
        "10mg",
        "Once daily (Morning)",
        "Hypertension"
      ],
      [
        "Cetirizine (Zyrtec)",
        "10mg",
        "As needed",
        "Seasonal Allergies"
      ],
      [
        "Multivitamin",
        "1 tablet",
        "Once daily",
        "General health"
      ]
    ]
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Medical History & Major Procedures"
  },
  {
    "type": "bullet_list_item",
    "text": "**2020:** Diagnosed with mild essential hypertension."
  },
  {
    "type": "bullet_list_item",
    "text": "**2015:** Appendectomy (Uncomplicated)."
  },
  {
    "type": "bullet_list_item",
    "text": "**2008:** Fractured left radius (Snowboarding accident, fully healed)."
  }
];
