

# SOC L1 Knowledge Base Alignment Tool

## Overview

A new standalone page (`/kb-alignment`) providing a rule-based, zero-AI, zero-credit alignment assistant. It reads existing KB content from `conceptDefinitions.ts` and `modules.ts`, displays it side-by-side with SOC L1 alignment checklists, and calculates a deterministic readiness score based on manual checklist completion.

No AI calls. No content generation. No credit consumption. Pure rule-based discipline enforcement.

## Architecture

### New Files

1. **`src/pages/KBAlignmentTool.tsx`** -- Main page component with side-by-side layout
2. **`src/data/socAlignmentRules.ts`** -- Static checklist definitions per tab (WHAT, WHY, WHO, WHEN, WHERE, HOW, Learn-to-Excel)
3. **`src/hooks/useAlignmentState.ts`** -- localStorage-backed state for checklist progress per module/topic

### Modified Files

4. **`src/App.tsx`** -- Add route `/kb-alignment` (admin-protected)

## Detailed Design

### 1. Alignment Rules (`socAlignmentRules.ts`)

Static, deterministic checklist definitions -- no AI involved:

```typescript
export const SOC_ALIGNMENT_RULES = {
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
    { id: 'when_2', label: 'Not time-based or theoretical', hint: 'Remove "during planning" or "quarterly" -- use shift-based triggers.' },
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
```

### 2. Alignment State Hook (`useAlignmentState.ts`)

- Persists checklist state to `localStorage` keyed by `kb-align-{moduleId}-{topicIndex}`
- Returns: `{ checks, toggleCheck, getScore, resetTopic }`
- Score = `(checkedItems / totalItems) * 100` -- purely deterministic

### 3. Main Page (`KBAlignmentTool.tsx`)

**Layout: Side-by-side, two-panel**

LEFT PANEL (40% width):
- Module selector dropdown (all 19 modules)
- Topic list for selected module (from `modules[].topics`)
- Per-topic readiness badge (score color: red/yellow/green)
- Overall module readiness score

RIGHT PANEL (60% width):
- Topic title
- Tab selector matching KB tabs: WHAT, WHY, WHO, WHEN, WHERE, HOW, Learn-to-Excel
- Current content displayed read-only (pulled from `conceptDefinitions`)
- Below content: alignment checklist for that tab
- Unchecked items show amber warning + hint text
- SOC L1 Readiness Score bar at bottom

**Score Display:**
- 0-40%: Red badge -- "Not SOC Ready"
- 41-70%: Amber badge -- "Partially Aligned"  
- 71-100%: Green badge -- "SOC L1 Ready"

**Final Validation Rule (displayed at top):**
> A topic is aligned ONLY IF a SOC L1 fresher can answer: "What do I do when I see an alert related to this topic?" without needing extra explanation.

### 4. Route Addition

Add to `App.tsx`:
```
<Route path="/kb-alignment" element={
  <ProtectedRoute requireAdmin><KBAlignmentTool /></ProtectedRoute>
} />
```

## Technical Notes

- Zero external API calls -- all data from existing `conceptDefinitions.ts` and `modules.ts`
- Zero AI/LLM usage -- all checklists are static rule definitions
- Zero credits consumed -- pure client-side localStorage state
- Checklist hints are static strings, not generated text
- Score is arithmetic: checked / total items
- Index-based concept lookup (already implemented via `getConceptByIndex`) handles topic name mismatches
- Admin-only route prevents student confusion

