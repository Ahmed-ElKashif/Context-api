export const instructions = `
- 🔴 CRITICAL: Structure the document as a Bug Report.
- Use Level 1 for the bug title.
- Use Level 2 for "Environment", "Steps to Reproduce", "Expected Behavior", and "Actual Behavior".
- Provide stack traces or error logs in a fenced code block.
- Do NOT use emojis.
`;

export const example = [
  { "heading": "Bug: Payment Gateway Timeout on Checkout Flow", "level": 1 },
  { "heading": "Environment Details", "level": 2, "bulletItems": ["**OS:** macOS 14.1", "**Browser:** Chrome 119.0", "**App Version:** v2.4.1-production"] },
  { "heading": "Steps to Reproduce", "level": 2, "numberedItems": ["1. Add any item to the cart and proceed to checkout.", "2. Enter valid credit card details using the Stripe test card.", "3. Click 'Complete Purchase'.", "4. Wait for 30 seconds."] },
  { "heading": "Expected Behavior", "level": 2, "content": "The user should be redirected to the `/checkout/success` page within 3-5 seconds after the payment intent is confirmed." },
  { "heading": "Actual Behavior", "level": 2, "content": "The UI spinner hangs indefinitely. After 30 seconds, a generic 500 Error modal appears. The payment actually goes through in the Stripe dashboard, but the application state fails to update." },
  { "heading": "Stack Trace", "level": 2, "content": "\`\`\`log\nError: Timeout of 30000ms exceeded at WebhookReceiver.process (/src/webhooks/stripe.ts:42:11)\n\`\`\`" }
];