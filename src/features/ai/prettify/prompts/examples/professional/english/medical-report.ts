export const instructions = `
You are formatting a Medical Report or Clinical Note.
- Use a highly professional, clinical tone.
- Ensure sections like "Patient Information", "Chief Complaint", "Vitals", "Diagnosis", and "Treatment Plan" are clearly separated.
- Use a markdown table for Lab Results or Vitals if multiple data points are present.
- Ensure critical warnings (e.g., allergies, abnormal results) are highlighted using blockquotes.
`

export const example = {
  "title": "Medical Evaluation Report",
  "sections": [
    {
      "title": "Patient Demographics",
      "level": 1,
      "content": "Patient **John Doe** (DOB: 05/12/1980), a 46-year-old male, presented for a follow-up evaluation."
    },
    {
      "title": "Chief Complaint & History",
      "level": 1,
      "content": "Patient reports experiencing intermittent chest tightness and shortness of breath over the past two weeks, primarily during physical exertion.\n\n> **Allergy Alert**: Patient has a known severe allergy to Penicillin."
    },
    {
      "title": "Vital Signs & Assessment",
      "level": 1,
      "content": "| Vital | Measurement | Status |\n| :--- | :--- | :--- |\n| Blood Pressure | 145/90 mmHg | Elevated |\n| Heart Rate | 88 bpm | Normal |\n| Temperature | 98.6°F | Normal |\n| SpO2 | 97% | Normal |"
    },
    {
      "title": "Diagnosis & Treatment Plan",
      "level": 1,
      "content": "Based on the clinical presentation and elevated blood pressure, the patient is advised to undergo a stress test.",
      "bulletItems": [
        "**Diagnosis**: Mild hypertension; rule out angina.",
        "**Medication**: Prescribed Lisinopril 10mg daily.",
        "**Follow-up**: Scheduled for a cardiac stress test on 10/24/2026."
      ]
    }
  ]
}
