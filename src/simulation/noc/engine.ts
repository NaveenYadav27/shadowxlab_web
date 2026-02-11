// SHADOWXLAB - NOC Simulation State Engine
// Manages topology, tickets, CLI, scoring

import { NOCSimState, NOCTicket, RCAReport } from './types';
import { createTopology } from './topology';
import { generateInitialTickets, generateTicket } from './tickets';
import { createInitialSession } from './cli';

export const createInitialNOCState = (): NOCSimState => ({
  topology: createTopology(),
  tickets: generateInitialTickets(),
  cliSession: createInitialSession('HQ-CORE-RTR'),
  activeTicketId: null,
  resolvedTickets: [],
  totalScore: 0,
  ticketsResolved: 0,
  slaBreaches: 0,
  falsePositivesIdentified: 0,
  rcaReports: [],
});

export type NOCAction =
  | { type: 'SELECT_TICKET'; ticketId: string }
  | { type: 'UPDATE_TICKET_STATUS'; ticketId: string; status: NOCTicket['status'] }
  | { type: 'RESOLVE_TICKET'; ticketId: string; resolution: string }
  | { type: 'MARK_FALSE_POSITIVE'; ticketId: string }
  | { type: 'ESCALATE_TICKET'; ticketId: string }
  | { type: 'SWITCH_DEVICE'; deviceId: string }
  | { type: 'ADD_LOG'; ticketId: string; log: NOCTicket['logs'][0] }
  | { type: 'INJECT_TICKET' }
  | { type: 'CHECK_SLA' }
  | { type: 'GENERATE_RCA'; ticketId: string }
  | { type: 'RESET' };

export const nocReducer = (state: NOCSimState, action: NOCAction): NOCSimState => {
  switch (action.type) {
    case 'SELECT_TICKET':
      return {
        ...state,
        activeTicketId: action.ticketId,
        tickets: state.tickets.map(t =>
          t.id === action.ticketId && t.status === 'open'
            ? { ...t, status: 'investigating' as const }
            : t
        ),
      };

    case 'UPDATE_TICKET_STATUS':
      return {
        ...state,
        tickets: state.tickets.map(t =>
          t.id === action.ticketId ? { ...t, status: action.status } : t
        ),
      };

    case 'RESOLVE_TICKET': {
      const ticket = state.tickets.find(t => t.id === action.ticketId);
      if (!ticket) return state;
      const resolvedAt = new Date();
      const slaBreached = resolvedAt > ticket.slaDeadline;
      const score = calculateTicketScore(ticket, slaBreached);
      return {
        ...state,
        tickets: state.tickets.map(t =>
          t.id === action.ticketId
            ? { ...t, status: 'resolved' as const, resolution: action.resolution, resolvedAt, slaBreached }
            : t
        ),
        resolvedTickets: [...state.resolvedTickets, action.ticketId],
        ticketsResolved: state.ticketsResolved + 1,
        totalScore: state.totalScore + score,
        slaBreaches: state.slaBreaches + (slaBreached ? 1 : 0),
      };
    }

    case 'MARK_FALSE_POSITIVE': {
      const ticket = state.tickets.find(t => t.id === action.ticketId);
      if (!ticket) return state;
      const correct = ticket.isFalsePositive;
      const score = correct ? 15 : -10;
      return {
        ...state,
        tickets: state.tickets.map(t =>
          t.id === action.ticketId ? { ...t, status: 'false_positive' as const, resolvedAt: new Date() } : t
        ),
        falsePositivesIdentified: state.falsePositivesIdentified + (correct ? 1 : 0),
        totalScore: state.totalScore + score,
        resolvedTickets: [...state.resolvedTickets, action.ticketId],
      };
    }

    case 'ESCALATE_TICKET':
      return {
        ...state,
        tickets: state.tickets.map(t =>
          t.id === action.ticketId ? { ...t, status: 'escalated' as const } : t
        ),
      };

    case 'SWITCH_DEVICE':
      return {
        ...state,
        cliSession: createInitialSession(action.deviceId),
      };

    case 'ADD_LOG':
      return {
        ...state,
        tickets: state.tickets.map(t =>
          t.id === action.ticketId ? { ...t, logs: [...t.logs, action.log] } : t
        ),
      };

    case 'INJECT_TICKET':
      return {
        ...state,
        tickets: [...state.tickets, generateTicket()],
      };

    case 'CHECK_SLA': {
      const now = new Date();
      return {
        ...state,
        tickets: state.tickets.map(t =>
          t.status !== 'resolved' && t.status !== 'closed' && t.status !== 'false_positive' && now > t.slaDeadline
            ? { ...t, slaBreached: true }
            : t
        ),
      };
    }

    case 'GENERATE_RCA': {
      const ticket = state.tickets.find(t => t.id === action.ticketId);
      if (!ticket || !ticket.resolvedAt) return state;
      const rca = generateRCA(ticket);
      return {
        ...state,
        rcaReports: [...state.rcaReports, rca],
      };
    }

    case 'RESET':
      return createInitialNOCState();

    default:
      return state;
  }
};

const calculateTicketScore = (ticket: NOCTicket, slaBreached: boolean): number => {
  let score = 0;
  // Base score for resolution
  score += ticket.priority === 'P1' ? 25 : ticket.priority === 'P2' ? 20 : ticket.priority === 'P3' ? 15 : 10;
  // SLA bonus/penalty
  if (!slaBreached) score += 10;
  else score -= 5;
  // Business impact bonus
  if (ticket.businessImpactScore > 70) score += 10;
  return score;
};

const generateRCA = (ticket: NOCTicket): RCAReport => {
  const duration = ticket.resolvedAt
    ? `${Math.round((ticket.resolvedAt.getTime() - ticket.createdAt.getTime()) / 60000)} minutes`
    : 'Unknown';

  return {
    ticketId: ticket.id,
    generatedAt: new Date(),
    summary: `Incident "${ticket.title}" was ${ticket.slaBreached ? 'resolved AFTER SLA breach' : 'resolved within SLA'}. Root cause: ${ticket.rootCause}`,
    timeline: [
      { time: ticket.createdAt.toLocaleTimeString(), event: 'Ticket created — initial alert received' },
      ...ticket.logs.map(l => ({ time: l.timestamp.toLocaleTimeString(), event: `[${l.source}] ${l.message}` })),
      ...(ticket.resolvedAt ? [{ time: ticket.resolvedAt.toLocaleTimeString(), event: `Ticket resolved: ${ticket.resolution || 'Fix applied'}` }] : []),
    ],
    rootCause: ticket.rootCause,
    impact: {
      users: ticket.affectedUsers,
      services: ticket.affectedDevices,
      duration,
      businessCost: ticket.businessImpactScore > 70 ? 'High — Revenue impacting' : ticket.businessImpactScore > 40 ? 'Medium — Productivity loss' : 'Low — Minimal impact',
    },
    ccnaConceptMapping: ticket.ccnaConceptMapping.map(obj => ({
      objective: obj,
      relevance: `Directly tested in this incident through ${ticket.ccnaTopics.join(', ')} troubleshooting`,
    })),
    configCorrections: ticket.configFix.length > 0 ? [{
      before: '! Faulty configuration (see running-config)',
      after: ticket.configFix.join('\n'),
      explanation: ticket.rootCause,
    }] : [],
    performanceScore: {
      detection: ticket.slaBreached ? 50 : 85,
      analysis: 75,
      resolution: ticket.resolution ? 80 : 60,
      documentation: 70,
      overall: ticket.slaBreached ? 60 : 80,
    },
    lessonsLearned: [
      `Root cause: ${ticket.rootCause}`,
      `CCNA domains tested: ${ticket.ccnaTopics.join(', ')}`,
      `SLA ${ticket.slaBreached ? 'BREACHED — improve detection and triage speed' : 'met — good response time'}`,
      `Business impact score: ${ticket.businessImpactScore}/100`,
    ],
  };
};
