export const instructions = `
- 🔴 CRITICAL: Structure the document as final project documentation.
- Use Level 1 for the Project Title.
- Use Level 2 for sections like System Architecture, Implementation Details, Challenges, and Future Work.
- Use bold text for technologies and tools used.
- Do not use any emojis.
`;

export const example = [
  { "heading": "Capstone Project: Smart Home IoT Hub", "level": 1 },
  { "heading": "System Architecture", "level": 2, "content": "The system utilizes a **Raspberry Pi 4** as the central hub, communicating with edge sensors via **MQTT** over local Wi-Fi. The backend API is written in **Node.js**." },
  { "heading": "Implementation Details", "level": 2, "bulletItems": ["**Frontend**: A **React** dashboard built with **TailwindCSS** for real-time monitoring.", "**Database**: **MongoDB** for storing historical temperature and humidity logs.", "**Authentication**: **JWT**-based user authentication."] },
  { "heading": "Challenges Faced", "level": 2, "content": "We struggled with network latency when querying the database for historical graphs. This was resolved by implementing a **Redis** caching layer for the most recent sensor readings, dropping query times from 400ms to 12ms." },
  { "heading": "Future Work", "level": 2, "content": "Future iterations should include a mobile application built in **React Native** and integration with third-party voice assistants like Amazon Alexa." }
];