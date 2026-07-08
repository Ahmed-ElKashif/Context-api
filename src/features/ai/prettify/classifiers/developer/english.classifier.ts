import { DocumentMetadata } from '../../document-classifier'

export class DeveloperEnglishClassifier {
  static classify(text: string, lowerText: string): DocumentMetadata | null {
    const patterns: string[] = []
    const detectedLanguage = 'english'

    // Changelog detection
    const isChangelog =
      /\b(changelog|release notes|version \d+\.\d+|added:|fixed:|changed:|deprecated:|removed:|breaking changes?)\b/.test(lowerText)

    if (isChangelog) {
      patterns.push('Version History')
      return { detectedType: 'Changelog', detectedLanguage, patterns }
    }

    // Database Schema detection
    const isSchema =
      /\b(create table|insert into|primary key|foreign key|varchar|json|uuid|boolean)\b/.test(lowerText) ||
      /\b(type\s+\w+\s+=\s+\{|interface\s+\w+\s+\{)\b/.test(text)

    if (isSchema) {
      patterns.push('Data Modeling')
      return { detectedType: 'Database Schema', detectedLanguage, patterns }
    }

    // Architecture Decision Record (ADR) detection
    const isADR =
      /\b(architecture decision record|adr|context and problem statement|decision drivers|considered options|decision outcome|positive consequences|negative consequences)\b/.test(lowerText)

    if (isADR) {
      patterns.push('Architectural Decision')
      return { detectedType: 'Architecture Decision Record', detectedLanguage, patterns }
    }

    // Pull Request detection
    const isPR =
      /\b(pull request|pr description|fixes #|closes #|testing steps|how to test)\b/.test(lowerText) ||
      (/\b(what changed|why is this needed|screenshots|checklist)\b/.test(lowerText) && /\b(pr|merge|review|commit|branch)\b/.test(lowerText))

    if (isPR) {
      patterns.push('Code Review Request')
      return { detectedType: 'Pull Request', detectedLanguage, patterns }
    }

    // Bug Report detection
    const isBugReport =
      /\b(bug report|issue ticket|steps to reproduce|expected behavior|actual behavior|stack trace|environment details|browser version)\b/.test(lowerText)

    if (isBugReport) {
      patterns.push('Defect Details')
      return { detectedType: 'Bug Report', detectedLanguage, patterns }
    }

    // Post-Mortem detection
    const isPostMortem =
      /\b(post-mortem|root cause analysis|rca|incident timeline|what went wrong|what went well|action items|preventative measures)\b/.test(lowerText)

    if (isPostMortem) {
      patterns.push('Incident Analysis')
      return { detectedType: 'Post-Mortem', detectedLanguage, patterns }
    }

    // Runbook detection
    const isRunbook =
      /\b(runbook|playbook|deployment steps|rollback procedure|troubleshooting guide|escalation path|system recovery)\b/.test(lowerText)

    if (isRunbook) {
      patterns.push('Operational Guide')
      return { detectedType: 'Runbook', detectedLanguage, patterns }
    }

    // Test Plan detection
    const isTestPlan =
      /\b(test plan|test cases|preconditions|test steps|expected results|actual results|pass\/fail|regression testing|qa signoff)\b/.test(lowerText)

    if (isTestPlan) {
      patterns.push('QA Testing')
      return { detectedType: 'Test Plan', detectedLanguage, patterns }
    }

    // User Story detection
    const isUserStory =
      /\b(user story|as a user|i want to|so that|acceptance criteria|story points|definition of done|agile ticket)\b/.test(lowerText)

    if (isUserStory) {
      patterns.push('Agile Requirements')
      return { detectedType: 'User Story', detectedLanguage, patterns }
    }

    // Security Audit detection
    const isSecurityAudit =
      /\b(security audit|vulnerability report|cve-\d{4}-\d+|cvss score|severity level|mitigation strategy|penetration test|xss|sqli)\b/.test(lowerText)

    if (isSecurityAudit) {
      patterns.push('Security Review')
      return { detectedType: 'Security Audit', detectedLanguage, patterns }
    }

    // API Reference detection
    const isApiReference =
      /\b(api reference|base url|request headers|response body|status codes|rate limiting|authentication token|bearer|query parameters)\b/.test(lowerText)

    if (isApiReference) {
      patterns.push('API Specs')
      return { detectedType: 'API Reference', detectedLanguage, patterns }
    }

    // System Design Document detection
    const isSystemDesign =
      /\b(system design|rfc|request for comments|high-level architecture|component diagram|data flow|capacity planning|scalability|bottlenecks)\b/.test(lowerText) &&
      !isADR

    if (isSystemDesign) {
      patterns.push('System Architecture')
      return { detectedType: 'System Design Document', detectedLanguage, patterns }
    }

    // Code Review Feedback detection
    const isCodeReview =
      /\b(code review|nit:|suggested change|please fix|LGTM|looks good to me|merge conflict|refactor this)\b/.test(lowerText)

    if (isCodeReview) {
      patterns.push('Peer Feedback')
      return { detectedType: 'Code Review Feedback', detectedLanguage, patterns }
    }

    // Release Notes detection
    const isReleaseNotes =
      /\b(release notes|version \d+\.\d+\.\d+|new features|bug fixes|improvements|known issues|upgrade instructions)\b/.test(lowerText) &&
      !isChangelog

    if (isReleaseNotes) {
      patterns.push('Version Release')
      return { detectedType: 'Release Notes', detectedLanguage, patterns }
    }

    // Sprint Retrospective detection
    const isSprintRetro =
      /\b(sprint retrospective|retro notes|what went well|what didn't go well|what can we improve|action items|sprint \d+)\b/.test(lowerText)

    if (isSprintRetro) {
      patterns.push('Agile Reflection')
      return { detectedType: 'Sprint Retrospective', detectedLanguage, patterns }
    }

    // Daily Standup Notes detection
    const isStandup =
      /\b(daily standup|scrum|what did you do yesterday|what will you do today|any blockers|impediments)\b/.test(lowerText)

    if (isStandup) {
      patterns.push('Daily Status')
      return { detectedType: 'Daily Standup Notes', detectedLanguage, patterns }
    }

    // Readme / Onboarding detection
    const isReadme =
      /\b(getting started|prerequisites|installation steps|how to run|local development|environment variables|npm install|yarn install)\b/.test(lowerText) &&
      !isRunbook

    if (isReadme) {
      patterns.push('Project Setup')
      return { detectedType: 'Readme / Onboarding', detectedLanguage, patterns }
    }

    // Database Migration Plan detection
    const isDbMigration =
      /\b(database migration|schema change|up script|down script|rollback steps|alter table|add column|drop table|data integrity)\b/.test(lowerText)

    if (isDbMigration) {
      patterns.push('DB Alteration')
      return { detectedType: 'Database Migration Plan', detectedLanguage, patterns }
    }

    // Contributing Guidelines detection
    const isContributing =
      /\b(contributing guidelines|how to contribute|code of conduct|branching strategy|commit message format|pull request process|fork and clone)\b/.test(lowerText)

    if (isContributing) {
      patterns.push('Open Source Rules')
      return { detectedType: 'Contributing Guidelines', detectedLanguage, patterns }
    }

    // Environment Setup Guide detection
    const isEnvSetup =
      /\b(environment setup|.env.example|docker-compose|kubernetes config|aws credentials|secret keys|ports|volume mounts)\b/.test(lowerText)

    if (isEnvSetup) {
      patterns.push('Infra Config')
      return { detectedType: 'Environment Setup Guide', detectedLanguage, patterns }
    }

    // Technical Documentation detection (Fallback for general tech docs)
    const isTechDoc =
      /\b(api|endpoint|swagger|openapi|technical spec|documentation)\b/.test(lowerText) ||
      /\b(const|let|var|function|class|def|import|export|public|private)\b/.test(text) ||
      /(GET|POST|PUT|DELETE|PATCH)\s+\//.test(text)

    if (isTechDoc) {
      if (/(GET|POST|PUT|DELETE|PATCH)\s+\//.test(text) || /\b(endpoint|api)\b/.test(lowerText)) patterns.push('API Endpoints')
      if (/\b(const|let|var|function|class|def|import|export)\b/.test(text)) patterns.push('Code Blocks')
      return { detectedType: 'Technical Documentation', detectedLanguage, patterns }
    }

    // Code Snippet detection (Absolute fallback for raw code)
    const isCodeSnippet =
      /\b(console\.log|import |export |function|class |public |private |const |let |var |def |return |=>|{|})\b/.test(text)

    if (isCodeSnippet) {
      patterns.push('Raw Code')
      return { detectedType: 'Code Snippet', detectedLanguage, patterns }
    }

    return null
  }
}
