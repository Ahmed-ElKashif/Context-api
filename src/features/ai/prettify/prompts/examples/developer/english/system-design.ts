export const instructions = `
- 🔴 CRITICAL: Structure the document as a System Design Document or RFC.
- Use Level 1 for the Title.
- Use Level 2 for Background, Proposed Architecture, Data Flow, and Alternatives Considered.
- Do NOT use emojis.
`;

export const example = [
  { "heading": "RFC: Event-Driven Architecture for Notifications", "level": 1 },
  { "heading": "Background", "level": 2, "content": "Currently, our monolithic backend handles email and push notifications synchronously during API requests. This leads to high latency during bulk operations and occasional dropped notifications if the third-party provider experiences downtime." },
  { "heading": "Proposed Architecture", "level": 2, "content": "We propose migrating to an event-driven model using **Apache Kafka**. The core API will simply publish generic `NotificationRequested` events to a Kafka topic. A separate, horizontally scalable microservice will consume these events and handle the actual delivery via SendGrid and Firebase." },
  { "heading": "Data Flow", "level": 2, "numberedItems": ["1. Client triggers an action (e.g., 'Mention User').", "2. Core API commits the change to Postgres and publishes to Kafka topic `user.events`.", "3. API returns 200 OK to the client immediately (< 50ms).", "4. Notification Service consumes the event, formats the template, and dispatches it.", "5. Failures are routed to a Dead Letter Queue (DLQ) for retry."] },
  { "heading": "Alternatives Considered", "level": 2, "bulletItems": ["**RabbitMQ:** Rejected due to our requirement for high throughput and long-term event retention/replayability.", "**AWS SQS:** Rejected to avoid vendor lock-in, as we operate in a multi-cloud environment."] }
];