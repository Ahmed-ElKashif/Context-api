export const instructions = `
- 🔴 CRITICAL: Structure the document as a Bug Report.
- Use Level 1 for the bug title.
- Use Level 2 for "Environment", "Steps to Reproduce", "Expected Behavior", and "Actual Behavior".
- Provide stack traces or error logs in a fenced code block.
- Do NOT use emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Bug: Payment Gateway Timeout on Checkout Flow"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Environment Details"
  },
  {
    "type": "bullet_list_item",
    "text": "**OS:** macOS 14.1"
  },
  {
    "type": "bullet_list_item",
    "text": "Browser:** Chrome 119.0"
  },
  {
    "type": "bullet_list_item",
    "text": "App Version:** v2.4.1-production"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Steps to Reproduce"
  },
  {
    "type": "numbered_list_item",
    "text": "Add any item to the cart and proceed to checkout."
  },
  {
    "type": "numbered_list_item",
    "text": "Enter valid credit card details using the Stripe test card."
  },
  {
    "type": "numbered_list_item",
    "text": "Click 'Complete Purchase'."
  },
  {
    "type": "numbered_list_item",
    "text": "Wait for 30 seconds."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Expected Behavior"
  },
  {
    "type": "paragraph",
    "text": "The user should be redirected to the `/checkout/success` page within 3-5 seconds after the payment intent is confirmed."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Actual Behavior"
  },
  {
    "type": "paragraph",
    "text": "The UI spinner hangs indefinitely. After 30 seconds, a generic 500 Error modal appears. The payment actually goes through in the Stripe dashboard, but the application state fails to update."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Stack Trace"
  },
  {
    "type": "code",
    "language": "log",
    "text": "Error: Timeout of 30000ms exceeded at WebhookReceiver.process (/src/webhooks/stripe.ts:42:11)"
  }
];