export const instructions = `
- 🔴 CRITICAL: Structure the document as a QA Test Plan or Test Case.
- Use Level 1 for the Test Plan Title.
- Use Level 2 for Preconditions, Test Steps, and Expected Results.
- Use numberedItems for the execution steps.
- Do NOT use emojis.
`;

export const example = [
  { "heading": "Test Case: User Password Reset Flow", "level": 1 },
  { "heading": "Preconditions", "level": 2, "bulletItems": ["The tester must have a registered account with access to the registered email inbox.", "The environment must be set to `Staging`.", "SendGrid API mock must be enabled."] },
  { "heading": "Test Steps", "level": 2, "numberedItems": ["1. Navigate to the login page and click 'Forgot Password'.", "2. Enter the registered email address and submit the form.", "3. Verify the success toast notification appears.", "4. Open the email client and click the reset link.", "5. Enter a new password that meets the security policy (1 uppercase, 1 number, min 8 chars).", "6. Attempt to log in with the new password."] },
  { "heading": "Expected Results", "level": 2, "bulletItems": ["The system generates exactly one reset token.", "The email is delivered within 10 seconds.", "The user is successfully authenticated with the new password.", "Attempting to use the old password yields an 'Invalid Credentials' error."] }
];