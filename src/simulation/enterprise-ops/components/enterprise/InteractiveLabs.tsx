import React, { useState, useCallback } from 'react';
import { useEnterprise } from '@eops/context/EnterpriseContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  BookOpen, 
  ArrowRight, 
  CheckCircle, 
  Clock,
  Target,
  Lightbulb,
  AlertTriangle,
  Link,
  Play,
  ChevronRight,
  ChevronLeft,
  Award,
  Eye,
  Zap
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface LabStep {
  id: string;
  title: string;
  instruction: string;
  action?: string;
  hint?: string;
  validation?: string;
}

interface Lab {
  id: string;
  title: string;
  environment: 'itsm' | 'grc' | 'bridge';
  duration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  roleRequired?: string;
  scenario: string;
  businessContext: string;
  whatYouDo: string;
  whyYouDoThis: string;
  steps: LabStep[];
  whatToObserve: string[];
  connectionToOther: string;
  realWorldInsight: string;
  professionalTip: string;
  auditQuestion?: string;
}

const professionalLabs: Lab[] = [
  {
    id: 'lab1',
    title: 'Incident Triage & Priority Matrix',
    environment: 'itsm',
    duration: '20 min',
    difficulty: 'beginner',
    roleRequired: 'it_support_l1',
    scenario: 'It\'s Monday 8:47 AM. The help desk phone is ringing. A trading floor manager reports that 15 traders cannot execute trades. Meanwhile, a single user in HR reports their printer is offline.',
    businessContext: 'Orion Financial Services processes $2.3B in daily transactions. Trading floor downtime costs approximately $50,000 per minute. The organization operates under SEC, FINRA, and SOC 2 compliance requirements.',
    whatYouDo: 'Assess both reported issues, determine priority based on business impact and urgency, and route to appropriate teams while managing stakeholder expectations.',
    whyYouDoThis: 'Priority determination directly affects SLA clocks, escalation paths, and resource allocation. A misclassified P1 wastes critical resources. A missed P1 causes regulatory exposure and massive financial loss.',
    steps: [
      {
        id: 'step1',
        title: 'Assess the Trading Floor Issue',
        instruction: 'Navigate to Incidents and review the open P1 incident. Note the business service affected and the number of users impacted.',
        action: 'Click on incident INC0012847 in the incident list',
        hint: 'Look for incidents with Priority 1 - these require immediate attention',
        validation: 'You should see the Payment gateway timeout incident'
      },
      {
        id: 'step2',
        title: 'Understand the Impact Chain',
        instruction: 'Examine the Configuration Item and Business Service fields. This tells you what systems are affected and which business processes depend on them.',
        hint: 'The CI field shows PAYMENT-API-PROD-01 which is critical infrastructure',
        validation: 'You understand that this affects the Payment Processing business service'
      },
      {
        id: 'step3',
        title: 'Check SLA Status',
        instruction: 'Review the SLA Due time. For P1 incidents, you typically have 4 hours to resolve. Calculate remaining time and assess whether escalation is needed.',
        hint: 'If SLA is at risk (< 2 hours remaining), consider escalating to L2 or management',
        validation: 'You can identify the SLA deadline and assess urgency'
      },
      {
        id: 'step4',
        title: 'Document and Escalate',
        instruction: 'If you cannot resolve immediately, document your initial assessment and escalate to the appropriate team. Use the Escalate button.',
        action: 'Click the Escalate button if this is beyond L1 capability',
        validation: 'Incident is escalated with proper documentation'
      }
    ],
    whatToObserve: [
      'Priority is calculated from Urgency × Impact matrix - not just caller sentiment',
      'SLA clock starts automatically when incident is created - every minute counts',
      'Business Service field determines who gets notified and escalation path',
      'Configuration Item enables impact analysis across dependent systems',
      'Assignment Group determines which team\'s queue receives the incident'
    ],
    connectionToOther: 'High-priority incidents (P1/P2) automatically trigger risk assessment in GRC. Repeated incidents on the same CI create audit findings for control weakness. SOC analysts monitor all security-category incidents in real-time.',
    realWorldInsight: 'In a real trading environment, a P1 incident triggers an automatic bridge call within 15 minutes. The incident commander (usually Service Owner or IT Director) leads the call. You will be asked: "What\'s the impact? Who is affected? What\'s your plan? When will it be resolved?" Have answers ready.',
    professionalTip: 'Never classify an incident as P1 just because the caller is loud. Use the matrix. Conversely, never downgrade a true P1 to avoid escalation - this creates legal and regulatory liability.',
    auditQuestion: 'Auditors will ask: "Show me how priority was determined for this incident." Your documentation must demonstrate that you followed the defined matrix, not gut feeling.'
  },
  {
    id: 'lab2',
    title: 'Change Impact Analysis & CAB Preparation',
    environment: 'itsm',
    duration: '30 min',
    difficulty: 'intermediate',
    roleRequired: 'change_manager',
    scenario: 'A database schema migration is scheduled for the customer portal. The development team says it\'s "low risk" but it touches the customer database. CAB meeting is in 2 hours.',
    businessContext: 'The customer portal serves 2.1 million customers. The customer database is classified as a Tier 1 critical asset. Any customer-facing outage requires regulatory notification within 72 hours under GDPR.',
    whatYouDo: 'Review the change request, validate risk assessment, identify affected CIs and dependencies, and prepare CAB briefing materials.',
    whyYouDoThis: 'Uncontrolled changes are the #1 cause of production incidents. CAB exists to ensure changes are properly assessed and stakeholders are aligned. A "low risk" label from developers doesn\'t mean low risk to the business.',
    steps: [
      {
        id: 'step1',
        title: 'Review the Change Request',
        instruction: 'Navigate to Changes and locate CHG0005234. Review the type, risk level, and requested implementation window.',
        action: 'Click on change CHG0005234',
        hint: 'Pay attention to the change type (Standard/Normal/Emergency) - each has different approval requirements'
      },
      {
        id: 'step2',
        title: 'Validate Risk Assessment',
        instruction: 'Compare the developer\'s "low risk" claim against the actual CIs affected. A schema change on a customer database is NOT low risk.',
        hint: 'Check Configuration Items field - CUSTOMER-DB-PROD indicates this is a production customer system'
      },
      {
        id: 'step3',
        title: 'Identify Dependencies',
        instruction: 'Check what other systems depend on CUSTOMER-DB-PROD. If the database fails, what else breaks?',
        hint: 'The CMDB shows CUSTOMER-PORTAL-APP depends on this database'
      },
      {
        id: 'step4',
        title: 'Assess Rollback Plan',
        instruction: 'Verify that a rollback plan exists. For database changes, this means tested backup restoration procedures.',
        validation: 'You confirm whether rollback is documented and tested'
      },
      {
        id: 'step5',
        title: 'Prepare CAB Summary',
        instruction: 'Document: What is changing, Why it\'s needed, What could go wrong, How we\'ll detect problems, How we\'ll roll back.',
        validation: 'You can articulate the risk to business stakeholders'
      }
    ],
    whatToObserve: [
      'Risk level should reflect business impact, not technical complexity',
      'CAB Required flag triggers multi-party approval workflow',
      'Implementation window must avoid peak business hours',
      'Backout plan is mandatory for Normal and Emergency changes',
      'Post-Implementation Review is required for all failed changes'
    ],
    connectionToOther: 'Failed changes create audit findings in GRC. A pattern of failed changes indicates control weakness and triggers regulatory scrutiny. Change success rate is a key metric for SOC 2 compliance.',
    realWorldInsight: 'At CAB, you\'ll face business stakeholders who don\'t understand technical details. Translate: "We\'re modifying 3 database tables" → "We\'re updating how customer preferences are stored, which could affect 2.1 million customer profiles if something goes wrong."',
    professionalTip: 'If a developer says "low risk" but affects production customer data, your job is to challenge that assessment. Ask: "What happens if this fails at 2 AM? Who gets called? What\'s the business cost of rollback?"',
    auditQuestion: 'Auditors ask: "Show me a change that was rejected or modified by CAB." They want evidence that CAB actually provides oversight, not rubber-stamp approval.'
  },
  {
    id: 'lab3',
    title: 'ITSM to GRC Bridge - Incident Creates Risk',
    environment: 'bridge',
    duration: '25 min',
    difficulty: 'intermediate',
    scenario: 'The payment gateway timeout incident (INC0012847) has been ongoing for 3 hours. It\'s now a P1 with potential customer transaction failures. This needs to surface in GRC.',
    businessContext: 'Under PCI-DSS and SOC 2, repeated payment system failures must be documented as operational risks. Regulators expect to see that IT incidents feed into enterprise risk management.',
    whatYouDo: 'Trace how a P1 incident automatically generates a risk entry, and understand how closing the incident affects the overall risk score.',
    whyYouDoThis: 'GRC teams cannot manually monitor all IT incidents. Automated bridges ensure significant operational issues are captured for risk assessment and regulatory reporting.',
    steps: [
      {
        id: 'step1',
        title: 'View the Active Incident',
        instruction: 'In ITSM, locate the P1 payment gateway incident. Note the business service and duration.',
        action: 'Navigate to Incidents and select INC0012847'
      },
      {
        id: 'step2',
        title: 'Switch to GRC Environment',
        instruction: 'Switch from ITSM to GRC using the environment switcher. Notice how the navigation changes.',
        action: 'Click the GRC toggle in the header'
      },
      {
        id: 'step3',
        title: 'Find the Linked Risk',
        instruction: 'Navigate to the Risk Register. Look for risks with linked incidents. The payment incident should appear.',
        hint: 'Look for RISK entries that reference INC numbers in their linked incidents field'
      },
      {
        id: 'step4',
        title: 'Understand the Impact',
        instruction: 'Observe how the incident duration and severity affect the risk score. Longer outages = higher risk.',
        validation: 'You understand the bridge between operational incidents and enterprise risk'
      },
      {
        id: 'step5',
        title: 'Resolve and Observe',
        instruction: 'Switch back to ITSM and resolve the incident. Then check GRC - the risk score should decrease.',
        action: 'Resolve the incident, then check GRC metrics'
      }
    ],
    whatToObserve: [
      'P1/P2 incidents automatically create or update risk entries',
      'Risk score calculation includes active incident count and severity',
      'Resolving incidents reduces overall organizational risk score',
      'The bridge is bidirectional - GRC can trigger IT security responses',
      'Audit trail maintains the link between incident and risk for compliance'
    ],
    connectionToOther: 'This demonstrates the core value of integrated GRC - IT operations and governance are not separate silos. What happens in ITSM matters for audit, compliance, and board reporting.',
    realWorldInsight: 'When a CISO reports to the board, they don\'t talk about incident tickets. They talk about risk. But that risk data comes from ITSM. If your ITSM data is garbage, your risk reporting is garbage.',
    professionalTip: 'The best GRC professionals understand ITSM deeply. They know that a "closed" incident doesn\'t mean the underlying risk is resolved - it means the symptom was addressed. Root cause analysis feeds into control improvements.',
    auditQuestion: 'Auditors ask: "How does your organization ensure IT incidents are considered in risk assessments?" This lab demonstrates the automated answer.'
  },
  {
    id: 'lab4',
    title: 'Audit Finding Lifecycle - From Open to Closed',
    environment: 'grc',
    duration: '35 min',
    difficulty: 'intermediate',
    roleRequired: 'internal_auditor',
    scenario: 'Internal Audit has identified that privileged access reviews are not being performed quarterly as required by policy (IAM-003). This is a HIGH severity finding with regulatory implications.',
    businessContext: 'Under SOX, SOC 2, and banking regulations, privileged access must be reviewed quarterly. Failure to do so is an automatic audit finding. Evidence of review must be documented and retained.',
    whatYouDo: 'Work the finding from Open through remediation to closure, including evidence collection, owner accountability, and validation.',
    whyYouDoThis: 'Audit findings represent documented control failures. Unresolved findings can result in qualified audit opinions, regulatory fines, and reputational damage. The lifecycle ensures accountability and evidence.',
    steps: [
      {
        id: 'step1',
        title: 'Review the Finding',
        instruction: 'Navigate to Audit Findings and select AUDIT-2024-F001. Understand the severity, control reference, and regulatory impact.',
        action: 'Click on the privileged access finding'
      },
      {
        id: 'step2',
        title: 'Understand Evidence Requirements',
        instruction: 'Check the Evidence Required field. For this finding, you need proof that access reviews were performed AND documented.',
        hint: 'Evidence Provided shows whether the owner has uploaded supporting documentation'
      },
      {
        id: 'step3',
        title: 'Review the Remediation Plan',
        instruction: 'Read the remediation plan. Is it specific? Does it address root cause? Does it have a timeline?',
        validation: 'You can assess whether the plan is adequate or needs revision'
      },
      {
        id: 'step4',
        title: 'Check Due Date Compliance',
        instruction: 'Compare the due date to today. If overdue, this escalates severity and may require executive notification.',
        hint: 'Overdue findings with regulatory impact require immediate escalation'
      },
      {
        id: 'step5',
        title: 'Validate and Close',
        instruction: 'Once evidence is provided and validated, you can close the finding. This updates the compliance score.',
        action: 'If evidence is provided, click Close Finding',
        validation: 'Closing the finding reduces open findings count and improves compliance score'
      }
    ],
    whatToObserve: [
      'Severity determines SLA - Critical findings have 30-day remediation window',
      'Regulatory Impact flag triggers additional reporting requirements',
      'Evidence must be uploaded before finding can be closed',
      'Closing findings improves overall compliance score',
      'Finding history is retained for audit trail and regulatory inspection'
    ],
    connectionToOther: 'This finding originated from IT access controls in ITSM. The remediation (automated access review) will be implemented as a change request in ITSM. GRC tracks the governance, ITSM implements the solution.',
    realWorldInsight: 'Big4 auditors have zero patience for "we\'re working on it." They want: specific remediation plan, named owner, committed timeline, and evidence of progress. If you can\'t show this, expect a qualified opinion.',
    professionalTip: 'As an internal auditor, your job is not to be liked. It\'s to identify control weaknesses before external auditors or regulators do. A finding you catch internally is fixable. A finding a regulator catches is a penalty.',
    auditQuestion: 'External auditors ask: "Show me your finding aging report. How many findings are overdue? What\'s your average time to remediation?" Know these numbers.'
  },
  {
    id: 'lab5',
    title: 'CISO Risk Acceptance Decision',
    environment: 'grc',
    duration: '25 min',
    difficulty: 'advanced',
    roleRequired: 'ciso',
    scenario: 'A legacy trading system has a critical vulnerability (CVE-2024-XXXX) that cannot be patched without a complete system rebuild estimated at $2.3M and 18 months. The business wants to continue operating.',
    businessContext: 'The trading system processes $500M daily. Downtime for rebuild would cause significant revenue loss. However, the vulnerability could be exploited, causing data breach and regulatory penalties up to $50M.',
    whatYouDo: 'As CISO, evaluate the risk, review compensating controls, and make an executive decision to either accept the risk (with documented justification) or demand remediation regardless of business impact.',
    whyYouDoThis: 'Not all risks can be immediately remediated. Risk acceptance is a legitimate strategy when: (1) compensating controls reduce likelihood, (2) business cost of remediation exceeds risk cost, (3) executive accountability is documented.',
    steps: [
      {
        id: 'step1',
        title: 'Review the Risk Details',
        instruction: 'Switch to CISO role and navigate to Risk Register. Find the legacy trading system risk.',
        action: 'Select the vulnerability risk from the register',
        hint: 'Look for RISK-2024-0086 with status "assessed"'
      },
      {
        id: 'step2',
        title: 'Assess Risk Score',
        instruction: 'Review Likelihood (2) × Impact (5) = Score 10. This is HIGH risk despite low likelihood because impact is catastrophic.',
        validation: 'You understand that high impact can make even unlikely events unacceptable'
      },
      {
        id: 'step3',
        title: 'Review Compensating Controls',
        instruction: 'Check linked controls (CTRL-SEC-015, CTRL-SEC-016). These are compensating controls that reduce exploitation likelihood.',
        hint: 'Compensating controls don\'t eliminate risk but reduce it to acceptable levels'
      },
      {
        id: 'step4',
        title: 'Make the Decision',
        instruction: 'You have two choices: Accept the risk with documented justification, or Demand Remediation regardless of cost.',
        action: 'Click Accept Risk and provide justification, OR click Escalate to demand remediation'
      },
      {
        id: 'step5',
        title: 'Document Justification',
        instruction: 'If accepting, document: Why you\'re accepting, what compensating controls exist, review timeline, and conditions that would trigger re-evaluation.',
        validation: 'Your justification is legally defensible and audit-ready'
      }
    ],
    whatToObserve: [
      'Risk acceptance requires CISO-level (or higher) authority',
      'Accepted risks remain on the register - they\'re not deleted',
      'Acceptance has an expiry date and mandatory review trigger',
      'If an incident occurs on an accepted-risk system, it escalates to Board level',
      'Acceptance justification becomes part of permanent audit record'
    ],
    connectionToOther: 'If an incident occurs on this system after risk acceptance, the ITSM incident will automatically link to this risk. The audit trail will show that leadership knowingly accepted the risk - this has legal implications.',
    realWorldInsight: 'In M&A due diligence, accepted risks are scrutinized heavily. "We knew about it but chose not to fix it" is a legal liability if something goes wrong. Your documented justification is evidence in potential litigation.',
    professionalTip: 'As CISO, you\'re not just a technical role - you\'re a business executive making risk decisions. When you accept a risk, you\'re saying "I am personally accountable if this goes wrong." Act accordingly.',
    auditQuestion: 'Board members ask: "What are our top 5 accepted risks and why haven\'t we fixed them?" Have a clear, business-language answer for each.'
  }
];

export function InteractiveLabs() {
  const { currentEnvironment, currentRole, setCurrentEnvironment, setCurrentRole } = useEnterprise();
  const [selectedLab, setSelectedLab] = useState<Lab | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [completedLabs, setCompletedLabs] = useState<Set<string>>(new Set());
  const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set());
  const [labStarted, setLabStarted] = useState(false);

  const filteredLabs = professionalLabs.filter(lab => 
    lab.environment === currentEnvironment || lab.environment === 'bridge'
  );

  const handleStartLab = useCallback((lab: Lab) => {
    // Set appropriate role if required
    if (lab.roleRequired) {
      setCurrentRole(lab.roleRequired as any);
    }
    // Set appropriate environment
    if (lab.environment !== 'bridge') {
      setCurrentEnvironment(lab.environment);
    }
    setSelectedLab(lab);
    setLabStarted(true);
    setCurrentStep(0);
    setCompletedSteps(new Set());
  }, [setCurrentRole, setCurrentEnvironment]);

  const handleCompleteStep = () => {
    if (selectedLab) {
      const stepId = `${selectedLab.id}-step${currentStep}`;
      setCompletedSteps(prev => new Set(prev).add(stepId));
      
      if (currentStep < selectedLab.steps.length - 1) {
        setCurrentStep(prev => prev + 1);
      }
    }
  };

  const handleCompleteLab = () => {
    if (selectedLab) {
      setCompletedLabs(prev => new Set(prev).add(selectedLab.id));
      setLabStarted(false);
      setCurrentStep(0);
    }
  };

  const getProgressPercent = () => {
    if (!selectedLab) return 0;
    return ((currentStep + 1) / selectedLab.steps.length) * 100;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-primary" />
            Professional Labs
          </h1>
          <p className="text-muted-foreground mt-1">
            Hands-on scenarios that teach how enterprise professionals actually work
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline">
            <Award className="w-3 h-3 mr-1" />
            {completedLabs.size}/{professionalLabs.length} completed
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Lab List */}
        <div className="space-y-3">
          <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">
            Available Labs
          </h3>
          {filteredLabs.map(lab => (
            <Card 
              key={lab.id}
              variant="interactive"
              onClick={() => !labStarted && setSelectedLab(lab)}
              className={cn(
                selectedLab?.id === lab.id && "ring-2 ring-primary",
                completedLabs.has(lab.id) && "border-success/50 bg-success/5"
              )}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {completedLabs.has(lab.id) ? (
                      <CheckCircle className="w-5 h-5 text-success" />
                    ) : (
                      <Target className="w-5 h-5 text-primary" />
                    )}
                    <Badge variant={lab.environment === 'itsm' ? 'itsm' : lab.environment === 'grc' ? 'grc' : 'info'}>
                      {lab.environment}
                    </Badge>
                  </div>
                  <Badge variant={lab.difficulty === 'advanced' ? 'critical' : lab.difficulty === 'intermediate' ? 'warning' : 'muted'}>
                    {lab.difficulty}
                  </Badge>
                </div>
                <h3 className="font-semibold text-sm mb-1">{lab.title}</h3>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {lab.duration}
                  </span>
                  <span>{lab.steps.length} steps</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Lab Detail */}
        <div className="lg:col-span-2">
          {selectedLab ? (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Badge variant={selectedLab.environment === 'itsm' ? 'itsm' : selectedLab.environment === 'grc' ? 'grc' : 'info'}>
                      {selectedLab.environment.toUpperCase()}
                    </Badge>
                    <Badge variant="outline">{selectedLab.duration}</Badge>
                    <Badge variant={selectedLab.difficulty === 'advanced' ? 'critical' : 'warning'}>
                      {selectedLab.difficulty}
                    </Badge>
                  </div>
                  {completedLabs.has(selectedLab.id) && (
                    <Badge variant="success">
                      <Award className="w-3 h-3 mr-1" /> Completed
                    </Badge>
                  )}
                </div>
                <CardTitle className="text-xl mt-3">{selectedLab.title}</CardTitle>
                {selectedLab.roleRequired && (
                  <p className="text-sm text-muted-foreground">
                    Recommended role: <span className="font-medium text-foreground">{selectedLab.roleRequired.replace(/_/g, ' ')}</span>
                  </p>
                )}
              </CardHeader>
              <CardContent className="space-y-6">
                {!labStarted ? (
                  <>
                    {/* Pre-Lab Overview */}
                    <div className="p-4 bg-muted rounded-lg">
                      <div className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
                        <Target className="w-4 h-4 text-primary" />
                        Scenario
                      </div>
                      <p className="text-sm text-muted-foreground">{selectedLab.scenario}</p>
                    </div>

                    <div className="p-4 bg-warning/10 border border-warning/20 rounded-lg">
                      <div className="flex items-center gap-2 text-sm font-semibold text-warning mb-2">
                        <Zap className="w-4 h-4" />
                        Business Context
                      </div>
                      <p className="text-sm text-muted-foreground">{selectedLab.businessContext}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
                          <ArrowRight className="w-4 h-4 text-info" />
                          What You'll Do
                        </div>
                        <p className="text-sm text-muted-foreground">{selectedLab.whatYouDo}</p>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
                          <Lightbulb className="w-4 h-4 text-warning" />
                          Why This Matters
                        </div>
                        <p className="text-sm text-muted-foreground">{selectedLab.whyYouDoThis}</p>
                      </div>
                    </div>

                    <Button 
                      variant="action" 
                      className="w-full"
                      onClick={() => handleStartLab(selectedLab)}
                    >
                      <Play className="w-4 h-4" />
                      Start Lab ({selectedLab.steps.length} steps)
                    </Button>
                  </>
                ) : (
                  <>
                    {/* Active Lab */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">Progress</span>
                        <span className="text-muted-foreground">Step {currentStep + 1} of {selectedLab.steps.length}</span>
                      </div>
                      <Progress value={getProgressPercent()} className="h-2" />
                    </div>

                    {/* Current Step */}
                    <Card variant="elevated" className="border-primary/30">
                      <CardHeader className="pb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                            {currentStep + 1}
                          </div>
                          <CardTitle className="text-base">{selectedLab.steps[currentStep].title}</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="text-sm">{selectedLab.steps[currentStep].instruction}</p>
                        
                        {selectedLab.steps[currentStep].action && (
                          <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg">
                            <span className="text-xs text-primary uppercase font-medium">Action Required</span>
                            <p className="text-sm mt-1">{selectedLab.steps[currentStep].action}</p>
                          </div>
                        )}

                        {selectedLab.steps[currentStep].hint && (
                          <div className="p-3 bg-muted rounded-lg">
                            <span className="text-xs text-muted-foreground uppercase">Hint</span>
                            <p className="text-sm mt-1">{selectedLab.steps[currentStep].hint}</p>
                          </div>
                        )}

                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            disabled={currentStep === 0}
                            onClick={() => setCurrentStep(prev => prev - 1)}
                          >
                            <ChevronLeft className="w-4 h-4" />
                            Previous
                          </Button>
                          {currentStep < selectedLab.steps.length - 1 ? (
                            <Button
                              variant="action"
                              className="flex-1"
                              onClick={handleCompleteStep}
                            >
                              Complete Step
                              <ChevronRight className="w-4 h-4" />
                            </Button>
                          ) : (
                            <Button
                              variant="success"
                              className="flex-1"
                              onClick={handleCompleteLab}
                            >
                              <Award className="w-4 h-4" />
                              Complete Lab
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Context Panels */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-info/10 border border-info/20 rounded-lg">
                        <div className="flex items-center gap-2 text-sm font-semibold text-info mb-2">
                          <Eye className="w-4 h-4" />
                          What to Observe
                        </div>
                        <ul className="text-xs space-y-1 text-muted-foreground">
                          {selectedLab.whatToObserve.slice(0, 3).map((item, i) => (
                            <li key={i}>• {item}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="p-4 bg-success/10 border border-success/20 rounded-lg">
                        <div className="flex items-center gap-2 text-sm font-semibold text-success mb-2">
                          <Link className="w-4 h-4" />
                          Connection
                        </div>
                        <p className="text-xs text-muted-foreground">{selectedLab.connectionToOther.slice(0, 150)}...</p>
                      </div>
                    </div>

                    <Button
                      variant="ghost"
                      className="w-full"
                      onClick={() => {
                        setLabStarted(false);
                        setCurrentStep(0);
                      }}
                    >
                      Exit Lab
                    </Button>
                  </>
                )}

                {/* Post-Lab Content (when not in active lab) */}
                {!labStarted && completedLabs.has(selectedLab.id) && (
                  <>
                    <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                      <div className="flex items-center gap-2 text-sm font-semibold text-primary mb-2">
                        <Lightbulb className="w-4 h-4" />
                        Professional Insight
                      </div>
                      <p className="text-sm italic">"{selectedLab.professionalTip}"</p>
                    </div>

                    {selectedLab.auditQuestion && (
                      <div className="p-4 bg-warning/10 border border-warning/20 rounded-lg">
                        <div className="flex items-center gap-2 text-sm font-semibold text-warning mb-2">
                          <AlertTriangle className="w-4 h-4" />
                          What Auditors Ask
                        </div>
                        <p className="text-sm">{selectedLab.auditQuestion}</p>
                      </div>
                    )}
                  </>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card variant="glass">
              <CardContent className="py-16 text-center text-muted-foreground">
                <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium">Select a lab to begin</p>
                <p className="text-sm mt-1">These labs teach real enterprise operations through hands-on scenarios</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
