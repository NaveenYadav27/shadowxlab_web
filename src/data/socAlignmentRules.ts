export interface AlignmentRule {
  id: string;
  label: string;
  hint: string;
}

export type AlignmentTab = 'what' | 'why' | 'who' | 'when' | 'where' | 'how' | 'progression';

export const TAB_LABELS: Record<AlignmentTab, string> = {
  what: 'WHAT',
  why: 'WHY',
  who: 'WHO',
  when: 'WHEN',
  where: 'WHERE',
  how: 'HOW',
  progression: 'Learn → Excel',
};

export const SOC_ALIGNMENT_RULES: Record<AlignmentTab, AlignmentRule[]> = {
  what: [
    { id: 'what_1', label: 'Mentions alerts, logs, or tickets', hint: 'Rewrite to explain what an L1 sees in an alert related to this concept.' },
    { id: 'what_2', label: 'Explains how this concept appears in a SOC', hint: 'Add context: where does this show up during a shift?' },
    { id: 'what_3', label: 'Avoids textbook-only definitions', hint: 'Replace academic language with operational phrasing.' },
  ],
  why: [
    { id: 'why_1', label: 'Explains security relevance (not business theory)', hint: 'Focus on what goes wrong if this is missed during triage.' },
    { id: 'why_2', label: 'Explains why an alert related to this matters', hint: 'Connect to alert severity, SLA, or escalation impact.' },
    { id: 'why_3', label: 'Avoids compliance or framework language', hint: 'Remove framework references; use SOC analyst language.' },
  ],
  who: [
    { id: 'who_1', label: 'Clearly states what SOC L1 must do', hint: 'Add explicit L1 action: triage, document, escalate, or close.' },
    { id: 'who_2', label: 'Clearly states what SOC L1 must NOT do', hint: 'Add boundary: what requires L2/L3 and should not be attempted.' },
    { id: 'who_3', label: 'Avoids role confusion', hint: 'Remove references to admin, manager, or engineering actions.' },
  ],
  when: [
    { id: 'when_1', label: 'Trigger-based (alert appears)', hint: 'Reframe: "When you see [specific alert/log pattern]..."' },
    { id: 'when_2', label: 'Not time-based or theoretical', hint: 'Remove "during planning" or "quarterly" — use shift-based triggers.' },
  ],
  where: [
    { id: 'where_1', label: 'Mentions SOC tools (SIEM, EDR, Email, Firewall, IAM)', hint: 'Specify which console or dashboard shows this data.' },
    { id: 'where_2', label: 'Frameworks optional but secondary', hint: 'Framework refs should support, not lead. SOC tool context first.' },
  ],
  how: [
    { id: 'how_1', label: 'Numbered steps', hint: 'Convert prose to numbered action sequence.' },
    { id: 'how_2', label: 'Executable by fresher', hint: 'Remove assumptions about prior knowledge. Add "look for..." phrasing.' },
    { id: 'how_3', label: 'No fixing, no admin actions', hint: 'L1 observes, documents, escalates. Remove remediation steps.' },
  ],
  progression: [
    { id: 'prog_1', label: 'Learn = fresher confidence', hint: 'Learn tasks should answer: "What am I looking at?"' },
    { id: 'prog_2', label: 'Excel = mid & senior improvement', hint: 'Excel tasks should involve multi-vector or mentoring scenarios.' },
    { id: 'prog_3', label: 'No new learning paths added', hint: 'Progression must use existing content, not introduce new tracks.' },
  ],
};

/** Total number of checklist items across all tabs */
export const TOTAL_RULES = Object.values(SOC_ALIGNMENT_RULES).reduce((sum, rules) => sum + rules.length, 0);
