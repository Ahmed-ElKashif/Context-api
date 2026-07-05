export const instructions = `
- 🔴 CRITICAL: Structure the document as final project documentation.
- Use Level 1 for the Project Title.
- Use Level 2 for sections like System Architecture, Implementation Details, Challenges, and Future Work.
- Use bold text for technologies and tools used.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Capstone Project: Smart Home IoT Hub"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "System Architecture"
  },
  {
    "type": "paragraph",
    "text": "The system utilizes a **Raspberry Pi 4** as the central hub, communicating with edge sensors via **MQTT** over local Wi-Fi. The backend API is written in **Node.js**."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Implementation Details"
  },
  {
    "type": "bullet_list_item",
    "text": "**Frontend**: A **React** dashboard built with **TailwindCSS** for real-time monitoring."
  },
  {
    "type": "bullet_list_item",
    "text": "**Database**: **MongoDB** for storing historical temperature and humidity logs."
  },
  {
    "type": "bullet_list_item",
    "text": "**Authentication**: **JWT**-based user authentication."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Challenges Faced"
  },
  {
    "type": "paragraph",
    "text": "We struggled with network latency when querying the database for historical graphs. This was resolved by implementing a **Redis** caching layer for the most recent sensor readings, dropping query times from 400ms to 12ms."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Future Work"
  },
  {
    "type": "paragraph",
    "text": "Future iterations should include a mobile application built in **React Native** and integration with third-party voice assistants like Amazon Alexa."
  }
];