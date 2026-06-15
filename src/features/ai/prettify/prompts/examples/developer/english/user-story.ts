export const instructions = `
- 🔴 CRITICAL: Structure the document as an Agile User Story or Feature Ticket.
- Use Level 1 for the Feature Title.
- Use Level 2 for the User Story (As a... I want to... So that...) and Acceptance Criteria.
- Use bulletItems for the criteria.
- Do NOT use emojis.
`;

export const example = [
  { "heading": "TICKET-892: Two-Factor Authentication (2FA) via Authenticator App", "level": 1 },
  { "heading": "User Story", "level": 2, "content": "> **As a** security-conscious user,\n> **I want to** enable Two-Factor Authentication using an app like Google Authenticator,\n> **So that** my account remains secure even if my password is compromised." },
  { "heading": "Acceptance Criteria", "level": 2, "bulletItems": ["**Given** a user navigates to Security Settings, **When** they click 'Enable 2FA', **Then** they are presented with a QR code.", "**Given** the user scans the QR code, **When** they input the 6-digit TOTP, **Then** 2FA is marked as active in the database.", "**Given** an active 2FA user logs in, **When** they enter their password, **Then** they are redirected to a TOTP verification screen before gaining session access.", "**Given** the user loses their device, **When** they use a recovery code, **Then** they can bypass the TOTP prompt once."] },
  { "heading": "Technical Notes", "level": 2, "content": "Use the `otplib` Node.js package to generate the TOTP secrets and verify tokens. Ensure the secret is encrypted at rest using the KMS key." }
];