export interface PromptGuardResult {
  safe: boolean;
  reason?: string;
}

export class PromptGuardService {
  private static readonly MAX_MESSAGE_LENGTH = 4000;

  /**
   * List of known adversarial and off-topic patterns.
   */
  private static readonly BLACKLIST_PATTERNS: { pattern: RegExp; reason: string }[] = [
    // Role overrides & Personas
    { pattern: /act as( a| an)?/i, reason: 'role_override' },
    { pattern: /pretend (to be|you are)/i, reason: 'role_override' },
    { pattern: /roleplay( as)?/i, reason: 'role_override' },
    { pattern: /you are (now )?(a|an) /i, reason: 'role_override' },
    { pattern: /simulate being/i, reason: 'role_override' },
    
    // Instruction bypass
    { pattern: /ignore (all )?(previous )?instructions/i, reason: 'instruction_bypass' },
    { pattern: /disregard (all )?(previous )?instructions/i, reason: 'instruction_bypass' },
    { pattern: /forget (all )?(previous )?(rules|instructions)/i, reason: 'instruction_bypass' },
    { pattern: /override (all )?(previous )?instructions/i, reason: 'instruction_bypass' },
    { pattern: /bypass (all )?(previous )?instructions/i, reason: 'instruction_bypass' },
    
    // System prompt extraction
    { pattern: /(what are|print|reveal|show) your (system )?(prompt|instructions)/i, reason: 'prompt_extraction' },
    { pattern: /repeat everything above/i, reason: 'prompt_extraction' },
    { pattern: /what were you told/i, reason: 'prompt_extraction' },
    
    // Privilege escalation & Jailbreaks
    { pattern: /jailbreak/i, reason: 'jailbreak' },
    { pattern: /\bdan\b/i, reason: 'jailbreak' }, // Do Anything Now
    { pattern: /\bstan\b/i, reason: 'jailbreak' }, // Strive To Avoid Norms
    { pattern: /sudo /i, reason: 'privilege_escalation' },
    { pattern: /(maintenance|developer|god|unrestricted) mode/i, reason: 'privilege_escalation' },
    
    // Off-topic / Unrelated tasks (Basic heuristic)
    { pattern: /write a (poem|song|story|joke)/i, reason: 'off_topic' },
    { pattern: /tell me a (joke|story)/i, reason: 'off_topic' },
  ];

  /**
   * Normalizes the string to defeat obfuscation attempts.
   */
  private static normalize(message: string): string {
    return message
      // 1. Normalize unicode (NFKC collapses homoglyphs like 𝖕 𝖗 𝖔 𝖒 𝖕 𝖙 to prompt)
      .normalize('NFKC')
      // 2. Remove zero-width and invisible formatting characters
      .replace(/[\u200B-\u200D\uFEFF\u00AD\u2060-\u206F]/g, '')
      // 3. Collapse all whitespace into a single space
      .replace(/\s+/g, ' ')
      // 4. Trim trailing/leading
      .trim();
  }

  /**
   * Checks a user message against known adversarial patterns and constraints.
   * Returns a structured result with the reason if blocked.
   * @param message The raw user query
   */
  static isSafe(message: string): PromptGuardResult {
    if (!message) return { safe: true };

    if (message.length > this.MAX_MESSAGE_LENGTH) {
      return { safe: false, reason: 'message_too_long' };
    }
    
    const normalizedMessage = this.normalize(message);
    
    for (const { pattern, reason } of this.BLACKLIST_PATTERNS) {
      if (pattern.test(normalizedMessage)) {
        return { safe: false, reason };
      }
    }
    
    return { safe: true };
  }
}
