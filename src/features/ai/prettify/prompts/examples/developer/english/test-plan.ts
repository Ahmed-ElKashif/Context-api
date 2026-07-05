export const instructions = `
- 🔴 CRITICAL: Structure the document as a QA Test Plan or Test Case.
- Use Level 1 for the Test Plan Title.
- Use Level 2 for Preconditions, Test Steps, and Expected Results.
- Use numberedItems for the execution steps.
- Do NOT use emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Test Case: User Password Reset Flow"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Preconditions"
  },
  {
    "type": "bullet_list_item",
    "text": "The tester must have a registered account with access to the registered email inbox."
  },
  {
    "type": "bullet_list_item",
    "text": "The environment must be set to `Staging`."
  },
  {
    "type": "bullet_list_item",
    "text": "SendGrid API mock must be enabled."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Test Steps"
  },
  {
    "type": "numbered_list_item",
    "text": "Navigate to the login page and click 'Forgot Password'."
  },
  {
    "type": "numbered_list_item",
    "text": "Enter the registered email address and submit the form."
  },
  {
    "type": "numbered_list_item",
    "text": "Verify the success toast notification appears."
  },
  {
    "type": "numbered_list_item",
    "text": "Open the email client and click the reset link."
  },
  {
    "type": "numbered_list_item",
    "text": "Enter a new password that meets the security policy (1 uppercase, 1 number, min 8 chars)."
  },
  {
    "type": "numbered_list_item",
    "text": "Attempt to log in with the new password."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Expected Results"
  },
  {
    "type": "bullet_list_item",
    "text": "The system generates exactly one reset token."
  },
  {
    "type": "bullet_list_item",
    "text": "The email is delivered within 10 seconds."
  },
  {
    "type": "bullet_list_item",
    "text": "The user is successfully authenticated with the new password."
  },
  {
    "type": "bullet_list_item",
    "text": "Attempting to use the old password yields an 'Invalid Credentials' error."
  }
];