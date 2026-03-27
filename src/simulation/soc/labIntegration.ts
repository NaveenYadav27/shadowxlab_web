// SHADOWXLAB - Lab SOC Integration Helper
// Automatically generates SOC view context for any lab

import { 
  SOCViewContext, 
  SOCObservableEvent, 
  SOCToolType, 
  LogSourceType,
  EscalationTrigger,
  LabSOCIntegration,
  MODULE_SOC_MAPPINGS
} from './types';
import { LabDefinition } from '../labs/LabEngine';

// ============================================================================
// LAB-TO-SOC EVENT GENERATOR
// ============================================================================

interface LabEventTemplate {
  labPattern: string; // Regex pattern to match lab IDs
  modulePattern: number[]; // Module IDs this applies to
  events: Partial<SOCObservableEvent>[];
  socView: Partial<SOCViewContext>;
}

// Templates for generating SOC events from labs
const LAB_EVENT_TEMPLATES: LabEventTemplate[] = [
  // Module 1: IRP Lifecycle Labs (specific matcher)
  {
    labPattern: 'lab-m1-irp-.*|.*irp.*|.*incident-response.*',
    modulePattern: [],
    events: [
      {
        source: 'windows_event',
        tool: 'siem',
        eventType: 'Suspicious Correlated Alert',
        severity: 'high',
        description: 'Monitoring pipeline escalated suspicious endpoint + identity activity'
      },
      {
        source: 'edr_telemetry',
        tool: 'edr',
        eventType: 'Endpoint Compromise Indicators',
        severity: 'high',
        description: 'Process tree + credential-access behavior detected on executive endpoint'
      },
      {
        source: 'firewall',
        tool: 'soar',
        eventType: 'Containment Playbook Trigger',
        severity: 'critical',
        description: 'Automated containment workflow initiated for active incident'
      }
    ],
    socView: {
      significance: 'This lab is connected to the full IRP lifecycle: Monitoring → Detection → Analysis → Containment → Resolution → Reporting → RCA, with evidence observed across SIEM, EDR, and SOAR.',
      analystActions: [
        'Validate detection signals against endpoint telemetry and attack timeline',
        'Escalate based on severity, scope, and role-specific action boundaries',
        'Execute containment with evidence preservation and business impact awareness',
        'Document reporting obligations and root-cause remediation actions'
      ],
      escalationTriggers: [
        {
          condition: 'Correlated endpoint compromise with credential access indicators',
          fromRole: 'l1_analyst',
          toRole: 'l2_analyst',
          slaMinutes: 15,
          priority: 'critical'
        }
      ]
    }
  },

  // Module 1: Business Impact Labs
  {
    labPattern: 'lab-m1-.*',
    modulePattern: [1],
    events: [
      {
        source: 'application',
        tool: 'siem',
        eventType: 'Business System Access',
        severity: 'info',
        description: 'User accessing critical business system'
      }
    ],
    socView: {
      significance: 'Business operations generate security telemetry. Understanding this connection is fundamental to SOC work.',
      analystActions: [
        'Monitor for unusual access patterns',
        'Verify business context for sensitive data access',
        'Check for compliance requirements'
      ]
    }
  },

  // Module 2: OS Fundamentals
  {
    labPattern: '.*process.*|.*service.*',
    modulePattern: [2, 4, 5],
    events: [
      {
        source: 'edr_telemetry',
        tool: 'edr',
        eventType: 'Process Execution',
        severity: 'low',
        description: 'Process started on endpoint'
      }
    ],
    socView: {
      significance: 'Every process execution is visible to EDR. Malware runs as processes - understanding normal vs abnormal is critical.',
      analystActions: [
        'Check process parent-child relationships',
        'Verify process is signed and legitimate',
        'Look for unusual command-line arguments'
      ]
    }
  },

  // Module 3: Networking
  {
    labPattern: '.*network.*|.*dns.*|.*traffic.*',
    modulePattern: [3, 10],
    events: [
      {
        source: 'firewall',
        tool: 'ndr',
        eventType: 'Network Connection',
        severity: 'info',
        description: 'Network traffic observed'
      },
      {
        source: 'dns',
        tool: 'siem',
        eventType: 'DNS Query',
        severity: 'info',
        description: 'DNS resolution request'
      }
    ],
    socView: {
      significance: 'Network telemetry reveals attacker movement. DNS queries, traffic patterns, and connection attempts are key indicators.',
      analystActions: [
        'Baseline normal traffic patterns',
        'Identify unusual destinations',
        'Check for beaconing behavior'
      ]
    }
  },

  // Malware/Threat Labs
  {
    labPattern: '.*malware.*|.*threat.*|.*attack.*',
    modulePattern: [7, 8, 15],
    events: [
      {
        source: 'edr_telemetry',
        tool: 'edr',
        eventType: 'Suspicious Execution',
        severity: 'high',
        description: 'Potentially malicious activity detected'
      },
      {
        source: 'dns',
        tool: 'ndr',
        eventType: 'C2 Communication',
        severity: 'critical',
        description: 'Possible command and control traffic'
      }
    ],
    socView: {
      significance: 'Malware leaves traces across multiple tools. EDR catches execution, NDR catches communication, SIEM correlates everything.',
      analystActions: [
        'Identify the initial access vector',
        'Map the attack chain using MITRE ATT&CK',
        'Determine scope of compromise',
        'Prepare containment actions'
      ],
      escalationTriggers: [
        {
          condition: 'Confirmed malware execution on business-critical system',
          fromRole: 'l1_analyst',
          toRole: 'l2_analyst',
          slaMinutes: 15,
          priority: 'critical'
        }
      ]
    }
  },

  // Alert Triage Labs
  {
    labPattern: '.*triage.*|.*alert.*',
    modulePattern: [11, 13],
    events: [
      {
        source: 'windows_event',
        tool: 'siem',
        eventType: 'Security Alert Generated',
        severity: 'medium',
        description: 'SIEM correlation rule triggered'
      }
    ],
    socView: {
      significance: 'Alert triage is the core L1 analyst skill. Every alert needs evaluation: true positive, false positive, or needs investigation.',
      analystActions: [
        'Review alert details and context',
        'Check related events and logs',
        'Determine if true positive or false positive',
        'Document findings and escalate if needed'
      ],
      escalationTriggers: [
        {
          condition: 'Confirmed true positive with active threat',
          fromRole: 'l1_analyst',
          toRole: 'l2_analyst',
          slaMinutes: 30,
          priority: 'urgent'
        }
      ]
    }
  },

  // Incident Response Labs
  {
    labPattern: '.*incident.*|.*response.*',
    modulePattern: [14],
    events: [
      {
        source: 'edr_telemetry',
        tool: 'soar',
        eventType: 'Incident Created',
        severity: 'high',
        description: 'Security incident requiring response'
      }
    ],
    socView: {
      significance: 'Incidents are confirmed security events requiring coordinated response. SOAR playbooks guide the response process.',
      analystActions: [
        'Follow incident response playbook',
        'Document all actions taken',
        'Coordinate with relevant teams',
        'Track SLA and compliance deadlines'
      ],
      escalationTriggers: [
        {
          condition: 'Incident requires containment actions',
          fromRole: 'l1_analyst',
          toRole: 'incident_responder',
          slaMinutes: 15,
          priority: 'critical'
        }
      ]
    }
  },

  // Compliance Labs
  {
    labPattern: '.*compliance.*|.*grc.*|.*cert.*|.*dpdp.*',
    modulePattern: [17],
    events: [
      {
        source: 'application',
        tool: 'compliance',
        eventType: 'Compliance Event',
        severity: 'medium',
        description: 'Regulatory compliance tracking event'
      }
    ],
    socView: {
      significance: 'SOC analysts must understand compliance requirements. CERT-In has 6-hour reporting, DPDP has 72-hour breach notification.',
      analystActions: [
        'Identify reportable incidents',
        'Track compliance deadlines',
        'Collect required evidence',
        'Coordinate with legal/compliance team'
      ]
    }
  },

  // Phishing Labs
  {
    labPattern: '.*phishing.*|.*email.*',
    modulePattern: [16, 17],
    events: [
      {
        source: 'email_gateway',
        tool: 'siem',
        eventType: 'Phishing Email Detected',
        severity: 'medium',
        description: 'Suspicious email reported or detected'
      }
    ],
    socView: {
      significance: '91% of cyberattacks start with phishing. Email gateway logs and user reports are critical for early detection.',
      analystActions: [
        'Analyze email headers',
        'Extract and analyze IOCs',
        'Check for user clicks/compromises',
        'Block malicious indicators'
      ]
    }
  }
];

// ============================================================================
// INTEGRATION GENERATOR
// ============================================================================

export const generateLabSOCIntegration = (lab: LabDefinition): LabSOCIntegration => {
  const now = new Date();
  
  // Find matching template
  const matchingTemplate = LAB_EVENT_TEMPLATES.find(template => {
    const patternMatch = new RegExp(template.labPattern, 'i').test(lab.id);
    const moduleMatch = template.modulePattern.includes(lab.moduleId);
    return patternMatch || moduleMatch;
  });

  // Get module mapping
  const moduleMapping = MODULE_SOC_MAPPINGS.find(m => m.moduleId === lab.moduleId);
  
  // Generate events
  const events: SOCObservableEvent[] = [];
  
  if (matchingTemplate?.events) {
    matchingTemplate.events.forEach((template, idx) => {
      events.push({
        id: `EVT-${lab.id}-${idx}`,
        timestamp: now,
        source: template.source || 'application',
        tool: template.tool || 'siem',
        eventType: template.eventType || 'Lab Event',
        description: template.description || `Event from ${lab.title}`,
        severity: template.severity || 'info',
        rawLog: `[${now.toISOString()}] ${template.eventType}: ${template.description}`,
        parsedFields: {
          labId: lab.id,
          moduleId: lab.moduleId.toString()
        }
      });
    });
  }

  // Generate SOC view context
  const socView: SOCViewContext = {
    observableEvents: events,
    detectingTools: moduleMapping?.primaryTools || ['siem'],
    significance: matchingTemplate?.socView?.significance || 
      `This activity generates observable events in the SOC. ${moduleMapping?.focusAreas[0] || ''}`,
    analystActions: matchingTemplate?.socView?.analystActions || [
      'Review the generated events in SIEM',
      'Correlate with other relevant logs',
      'Document findings'
    ],
    escalationTriggers: matchingTemplate?.socView?.escalationTriggers || [],
    mitreMapping: lab.tags?.includes('mitre') ? {
      tactic: 'Various',
      technique: 'See lab content',
      techniqueId: 'T0000'
    } : undefined
  };

  return {
    labId: lab.id,
    moduleId: lab.moduleId,
    generatedEvents: events,
    socView,
    metricsImpact: {
      alertsGenerated: events.filter(e => e.severity !== 'info').length,
      riskScoreChange: events.some(e => e.severity === 'critical') ? 5 : 0
    }
  };
};

// ============================================================================
// AUTO-REGISTER ALL LABS
// ============================================================================

export const generateAllLabIntegrations = (labs: LabDefinition[]): Map<string, LabSOCIntegration> => {
  const integrations = new Map<string, LabSOCIntegration>();
  
  labs.forEach(lab => {
    const integration = generateLabSOCIntegration(lab);
    integrations.set(lab.id, integration);
  });
  
  return integrations;
};

// ============================================================================
// HELPER: Get SOC context for current lab
// ============================================================================

export const getSOCContextForLab = (
  labId: string, 
  integrations: Map<string, LabSOCIntegration>
): SOCViewContext | null => {
  const integration = integrations.get(labId);
  return integration?.socView || null;
};

export default generateLabSOCIntegration;
