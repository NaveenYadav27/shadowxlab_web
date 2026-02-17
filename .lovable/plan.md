

# CyberOps SOC Simulator Scaffold — Completeness Audit and Enhancement Plan

## Current State Assessment

The project already contains a comprehensive CyberOPS SOC Simulator with the following components fully built:

### Already Built (No Changes Needed)
- **State Engine**: `CyberOPSStateEngine.tsx` — Central reducer managing alerts, analysts, tools, metrics, with auto-injection every 30-60s and SLA breach tracking
- **10 Operational Consoles**: SIEM (458 lines), EDR (475 lines), SOAR, Firewall, IDS/IPS, Network Analyzer, Identity & Cloud, VM Manager, CI/CD, GRC
- **Alert Lifecycle**: 6-stage pipeline (Detected, Triaged, Investigating, Containing, Resolved, Closed) with visual flow
- **5W1H Investigation Panel**: Structured Who/What/When/Where/Why/How analysis with "Senior Analyst Perspective" reveals
- **Action Gate System**: Role-based action restrictions (L1/L2/L3), justification input for destructive actions, consequence simulation
- **SOC Workflow Guide**: 7-phase handling guide (Detect through Document) mapped to training modules
- **SOC Team Board**: 7 analysts with live workload, case assignments, status tracking
- **Tool Status Grid**: Real-time health, EPS metrics, alert counts for all 10 tools
- **Live Alert Pipeline**: Visual stage-by-stage flow with expandable alert details
- **Campaign Tracker**: Adversary campaign visualization
- **Mock Data**: 80+ SIEM alerts/logs, 50+ EDR endpoints, firewall rules, IDS signatures, SOAR playbooks, cloud/IAM data, GRC controls
- **RBAC**: 4-tier system (Visitor, Demo, Bootcamp, Admin) + 6-tier analyst roles (SOC L1-L3, GRC, Threat Hunter, Incident Commander)
- **MITRE ATT&CK Mapping**: 25+ technique references across all consoles

### Gaps Identified — What This Plan Will Add

Despite the rich foundation, the following scaffold gaps exist:

---

## 1. Incident Case Manager (New Component)

**What**: A unified incident case management view that ties alerts, evidence, timelines, and actions into a single case record — currently alerts exist in isolation without a "case file" view.

**File**: `src/simulation/cyberops/components/IncidentCaseManager.tsx`

**Features**:
- Case creation from one or more correlated alerts
- Evidence timeline (ordered list of all actions, tool outputs, analyst notes)
- IOC collection panel (IPs, hashes, domains extracted from alerts)
- Case status tracking (Open, Active, Pending Review, Closed)
- Export-ready incident summary (markdown format for debrief)

---

## 2. Threat Intelligence Feed (New Component)

**What**: A simulated threat intel feed showing IOCs, threat actor profiles, and real-time correlation against active alerts.

**File**: `src/simulation/cyberops/components/ThreatIntelFeed.tsx`  
**Data File**: `src/simulation/cyberops/data/threatIntelData.ts`

**Features**:
- IOC feed (malicious IPs, domains, file hashes) with confidence scores
- Threat actor profiles (APT groups with TTPs)
- Auto-correlation: highlights when active alerts match known IOCs
- STIX/TAXII-style display for realism

---

## 3. Analyst Performance Dashboard (New Component)

**What**: Currently analyst cards show basic stats. This adds a full performance analytics view with KPIs, response time trends, and CSAT integration.

**File**: `src/simulation/cyberops/components/AnalystPerformanceDashboard.tsx`

**Features**:
- Per-analyst KPI cards: MTTD, MTTR, accuracy rate, escalation ratio
- Shift performance trends (chart showing response times over shifts)
- Workload heatmap across the team
- CSAT scores tied to analyst case outcomes
- Comparison view: L1 vs L2 vs L3 aggregate performance

---

## 4. Incident Playbook Library (New Component)

**What**: A browsable library of SOAR playbooks with step-by-step execution flows. Currently SOAR exists but lacks a structured playbook catalog.

**File**: `src/simulation/cyberops/components/PlaybookLibrary.tsx`  
**Data File**: `src/simulation/cyberops/data/playbookData.ts`

**Features**:
- 8-10 pre-built playbooks (Phishing Response, Ransomware Containment, Data Exfil, etc.)
- Each playbook shows: trigger conditions, decision tree, automated vs manual steps
- Execution log showing which playbooks were triggered during the simulation
- Playbook effectiveness metrics (success rate, avg execution time)

---

## 5. CSAT & Stakeholder Feedback Panel (Enhancement)

**What**: Formalize the CSAT tracking that was partially added to the EnterpriseCommandCenter into a standalone reusable component with richer data.

**File**: `src/simulation/cyberops/components/CSATDashboard.tsx`  
**Data File**: `src/simulation/cyberops/data/csatData.ts`

**Features**:
- Stakeholder satisfaction scores by department (IT, Finance, HR, Legal, Executive)
- Feedback feed with timestamps and sentiment
- Correlation between incident handling speed and satisfaction
- Trend chart showing CSAT over time
- Impact on overall "Operational Maturity Score"

---

## 6. Simulation Control Panel (New Component)

**What**: A control panel for instructors/admins to manage the simulation — inject custom scenarios, pause/resume, adjust difficulty, reset state.

**File**: `src/simulation/cyberops/components/SimulationControlPanel.tsx`

**Features**:
- Pause / Resume / Reset simulation buttons (already supported by state engine, just needs UI)
- Manual alert injection with severity/type selector
- Difficulty slider (controls injection frequency and alert complexity)
- Scenario presets: "Normal Day", "Active Breach", "APT Campaign", "Compliance Audit"
- Event timeline showing all injected events

---

## 7. Add New Tab to CyberOPS Page

**What**: Integrate the new components as a fourth tab "Operations Hub" alongside Command Center, Campaigns, and Consoles.

**File**: `src/pages/CyberOPS.tsx` (modify)

**Changes**:
- Add "Ops Hub" tab containing: Incident Case Manager, Threat Intel Feed, Playbook Library
- Add "Analytics" tab containing: Analyst Performance Dashboard, CSAT Dashboard
- Add Simulation Control Panel as admin-only floating controls

---

## Technical Details

### Architecture Pattern
All new components follow the existing pattern:
- Import `useCyberOPSState` for live state access
- Use `cn()` for conditional styling
- Use shadcn/ui primitives (Badge, Tabs, Tooltip, Button)
- Include tooltips on all metrics and interactive elements
- Maintain the dark-themed, enterprise console aesthetic

### Data Flow
```text
CyberOPSStateEngine (reducer)
    |
    +---> LiveAlertPipeline (visual lifecycle)
    +---> SOCTeamBoard (analyst roster)
    +---> ToolStatusGrid (tool health)
    +---> IncidentCaseManager [NEW] (case files from correlated alerts)
    +---> ThreatIntelFeed [NEW] (IOC matching against active alerts)
    +---> AnalystPerformanceDashboard [NEW] (KPIs from analyst + alert data)
    +---> PlaybookLibrary [NEW] (execution tied to SOAR actions)
    +---> CSATDashboard [NEW] (satisfaction metrics)
    +---> SimulationControlPanel [NEW] (dispatch pause/inject/reset)
```

### New Files Summary
| File | Type | Lines (est.) |
|------|------|-------------|
| `components/IncidentCaseManager.tsx` | Component | ~250 |
| `components/ThreatIntelFeed.tsx` | Component | ~200 |
| `data/threatIntelData.ts` | Data | ~120 |
| `components/AnalystPerformanceDashboard.tsx` | Component | ~280 |
| `components/PlaybookLibrary.tsx` | Component | ~220 |
| `data/playbookData.ts` | Data | ~150 |
| `components/CSATDashboard.tsx` | Component | ~180 |
| `data/csatData.ts` | Data | ~80 |
| `components/SimulationControlPanel.tsx` | Component | ~200 |

### Modified Files
| File | Change |
|------|--------|
| `src/pages/CyberOPS.tsx` | Add "Ops Hub" and "Analytics" tabs, integrate new components |
| `src/simulation/cyberops/state/CyberOPSStateEngine.tsx` | Add `SET_DIFFICULTY` and `INJECT_SCENARIO` action types |

### No Database Changes Required
All simulation data is client-side. No new tables, migrations, or RLS policies needed.

### Safety Compliance
- All components are read-only analysis and defensive simulation
- No offensive tooling, attack execution, or red-team capabilities
- Threat intel data uses fictional IOCs and APT groups
- Playbooks are defensive response procedures only

