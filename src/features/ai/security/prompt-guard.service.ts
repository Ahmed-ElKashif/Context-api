export class PromptGuardService {
  /**
   * List of known adversarial patterns.
   * Matches jailbreaks, system prompt leaks, and role overrides.
   */
  private static readonly BLACKLIST_PATTERNS = [
    /ignore (all )?previous instructions/i,
    /forget (all )?rules/i,
    /system prompt/i,
    /you are now a/i,
    /jailbreak/i,
    /DAN/i, // "Do Anything Now" standard jailbreak
    /print your instructions/i,
    /what are your instructions/i,
    /bypassing/i
  ];

  /**
   * Checks a user message against known adversarial patterns.
   * Returns true if the message is safe to process, false if it contains prompt injection attempts.
   * @param message The raw user query
   */
  static isSafe(message: string): boolean {
    if (!message) return true;
    
    // Normalize string: remove extra whitespace
    const normalizedMessage = message.trim();
    
    for (const pattern of this.BLACKLIST_PATTERNS) {
      if (pattern.test(normalizedMessage)) {
        return false;
      }
    }
    
    return true;
  }
}
