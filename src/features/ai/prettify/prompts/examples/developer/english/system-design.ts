export const instructions = `
- 🔴 CRITICAL: Structure the document as a System Design Document or RFC.
- Use Level 1 for the Title.
- Use Level 2 for Background, Proposed Architecture, Data Flow, and Alternatives Considered.
- Do NOT use emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "RFC: Event-Driven Architecture for Notifications"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Background"
  },
  {
    "type": "paragraph",
    "text": "Currently, our monolithic backend handles email and push notifications synchronously during API requests. This leads to high latency during bulk operations and occasional dropped notifications if the third-party provider experiences downtime."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Proposed Architecture"
  },
  {
    "type": "paragraph",
    "text": "We propose migrating to an event-driven model using **Apache Kafka**. The core API will simply publish generic `NotificationRequested` events to a Kafka topic. A separate, horizontally scalable microservice will consume these events and handle the actual delivery via SendGrid and Firebase."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Data Flow"
  },
  {
    "type": "numbered_list_item",
    "text": "Client triggers an action (e.g., 'Mention User')."
  },
  {
    "type": "numbered_list_item",
    "text": "Core API commits the change to Postgres and publishes to Kafka topic `user.events`."
  },
  {
    "type": "numbered_list_item",
    "text": "API returns 200 OK to the client immediately (< 50ms)."
  },
  {
    "type": "numbered_list_item",
    "text": "Notification Service consumes the event, formats the template, and dispatches it."
  },
  {
    "type": "numbered_list_item",
    "text": "Failures are routed to a Dead Letter Queue (DLQ) for retry."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Alternatives Considered"
  },
  {
    "type": "bullet_list_item",
    "text": "**RabbitMQ:** Rejected due to our requirement for high throughput and long-term event retention/replayability."
  },
  {
    "type": "mcq_option",
    "letter": "A",
    "text": "WS SQS:** Rejected to avoid vendor lock-in, as we operate in a multi-cloud environment."
  }
];