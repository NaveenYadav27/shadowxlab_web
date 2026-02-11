// SHADOWXLAB - Enterprise Workday Simulation Types
// Models a real enterprise workday with tickets, emails, tasks, and hidden threats

export interface WorkdayEmail {
  id: string;
  from: string;
  fromEmail: string;
  to: string;
  subject: string;
  body: string;
  timestamp: Date;
  isRead: boolean;
  isPhishing: boolean;
  category: 'routine' | 'urgent' | 'vendor' | 'internal' | 'hr' | 'it';
  attachments?: string[];
  redFlags?: string[]; // Hidden indicators for analyst detection
  replyChain?: { from: string; body: string; timestamp: Date }[];
}

export interface ITSMTicket {
  id: string;
  title: string;
  description: string;
  category: 'incident' | 'service_request' | 'change' | 'problem';
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'new' | 'assigned' | 'in_progress' | 'pending' | 'resolved' | 'closed';
  assignedTo: string;
  requestedBy: string;
  department: string;
  createdAt: Date;
  updatedAt: Date;
  slaDeadline: Date;
  notes: string[];
  isAnomalous: boolean; // Connected to scenario
  anomalyType?: string;
}

export interface ApprovalRequest {
  id: string;
  type: 'access_request' | 'change_request' | 'vendor_payment' | 'exception_request';
  title: string;
  requestedBy: string;
  department: string;
  description: string;
  amount?: number;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: Date;
  deadline: Date;
  isAnomalous: boolean;
  anomalyDetails?: string;
}

export interface WorkdayNotification {
  id: string;
  type: 'info' | 'warning' | 'alert' | 'reminder';
  title: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
  source: string;
}

export interface DepartmentContext {
  name: string;
  headCount: number;
  activeTickets: number;
  pendingApprovals: number;
  recentActivity: string;
}

export interface ScenarioEvent {
  id: string;
  triggerTime: number; // seconds from scenario start
  type: 'email' | 'ticket' | 'approval' | 'notification' | 'pressure';
  data: WorkdayEmail | ITSMTicket | ApprovalRequest | WorkdayNotification;
  isAnomalous: boolean;
  description: string; // Internal description for scenario logic
}

export interface WorkdayScenario {
  id: string;
  title: string;
  description: string;
  moduleId: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: number; // minutes
  objectives: string[];
  timeline: ScenarioEvent[];
  decisionPoints: DecisionPoint[];
  expectedDetectionWindow: number; // seconds - when a good analyst would detect
  consequences: ScenarioConsequence[];
}

export interface DecisionPoint {
  id: string;
  triggerCondition: 'email_opened' | 'email_reported' | 'email_ignored' | 'ticket_escalated' | 'approval_approved' | 'approval_rejected' | 'time_elapsed';
  triggerValue?: string; // specific email/ticket ID or time in seconds
  question: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
    consequence: string;
    feedback: string;
  }[];
  timeLimit?: number;
}

export interface ScenarioConsequence {
  triggeredBy: string; // decision point ID
  outcome: 'detected' | 'missed' | 'partial' | 'escalated_too_late';
  description: string;
  businessImpact: string;
  terminalOutput: string[];
}

export interface WorkdayState {
  isRunning: boolean;
  elapsedSeconds: number;
  emails: WorkdayEmail[];
  tickets: ITSMTicket[];
  approvals: ApprovalRequest[];
  notifications: WorkdayNotification[];
  selectedView: 'inbox' | 'tickets' | 'approvals' | 'dashboard';
  selectedItemId: string | null;
  detectedAnomalies: string[]; // IDs of items user flagged
  missedAnomalies: string[];
  decisionsLog: {
    timestamp: number;
    action: string;
    itemId: string;
    outcome: 'correct' | 'incorrect' | 'partial';
  }[];
  activeDecisionPoint: DecisionPoint | null;
  scenarioPhase: 'normal_ops' | 'anomaly_emerging' | 'incident_active' | 'resolution' | 'debrief';
}
