export const instructions = `
You are formatting a Medical Report or Clinical Note.
- Use a highly professional, clinical tone.
- Ensure sections like "Patient Information", "Chief Complaint", "Vitals", "Diagnosis", and "Treatment Plan" are clearly separated.
- Use a markdown table for Lab Results or Vitals if multiple data points are present.
- Ensure critical warnings (e.g., allergies, abnormal results) are highlighted using blockquotes.
`

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Medical Evaluation Report"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Patient Demographics"
  },
  {
    "type": "paragraph",
    "text": "Patient **John Doe** (DOB: 05/12/1980), a 46-year-old male, presented for a follow-up evaluation."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Chief Complaint & History"
  },
  {
    "type": "paragraph",
    "text": "Patient reports experiencing intermittent chest tightness and shortness of breath over the past two weeks, primarily during physical exertion."
  },
  {
    "type": "quote",
    "text": "**Allergy Alert**: Patient has a known severe allergy to Penicillin."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Vital Signs & Assessment"
  },
  {
    "type": "table",
    "headers": ["Vital", "Measurement", "Status"],
    "rows": [
      ["Blood Pressure", "145/90 mmHg", "Elevated"],
      ["Heart Rate", "88 bpm", "Normal"],
      ["Temperature", "98.6°F", "Normal"],
      ["SpO2", "97%", "Normal"]
    ]
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Diagnosis & Treatment Plan"
  },
  {
    "type": "paragraph",
    "text": "Based on the clinical presentation and elevated blood pressure, the patient is advised to undergo a stress test."
  },
  {
    "type": "bullet_list_item",
    "text": "**Diagnosis**: Mild hypertension; rule out angina."
  },
  {
    "type": "bullet_list_item",
    "text": "**Medication**: Prescribed Lisinopril 10mg daily."
  },
  {
    "type": "bullet_list_item",
    "text": "**Follow-up**: Scheduled for a cardiac stress test on 10/24/2026."
  }
];
