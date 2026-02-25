
CREATE TABLE public.soc_curriculum_modules (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  module_id INTEGER NOT NULL UNIQUE,
  module_name TEXT NOT NULL,
  soc_domain TEXT NOT NULL,
  target_roles TEXT[] NOT NULL DEFAULT '{}',
  key_tools TEXT[] NOT NULL DEFAULT '{}',
  lab_name TEXT NOT NULL,
  lab_tools TEXT[] NOT NULL DEFAULT '{}',
  ppt_file_name TEXT NOT NULL,
  lab_file_name TEXT NOT NULL,
  version TEXT NOT NULL DEFAULT '1.0',
  last_updated TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  ip_status TEXT NOT NULL DEFAULT 'ShadowXLab Proprietary',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.soc_curriculum_modules ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to curriculum modules"
  ON public.soc_curriculum_modules
  FOR SELECT
  USING (true);

CREATE POLICY "Allow admin insert/update on curriculum modules"
  ON public.soc_curriculum_modules
  FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.user_roles
      WHERE user_roles.user_id = auth.uid()
      AND user_roles.role = 'admin'
    )
  );

INSERT INTO public.soc_curriculum_modules (module_id, module_name, soc_domain, target_roles, key_tools, lab_name, lab_tools, ppt_file_name, lab_file_name) VALUES
(1, 'Enterprise Context & SOC Mission', 'Visibility & Awareness', ARRAY['L1','L2','L3'], ARRAY['Enterprise Asset Inventory','Business Impact Console','SOC Role Simulator'], 'Enterprise Asset & Impact Discovery Lab', ARRAY['Enterprise Asset Inventory','Business Impact Console'], 'SXL-M01-Enterprise-Context-SOC-Mission.pptx', 'SXL-LAB01-Enterprise-Asset-Impact-Discovery.pdf'),
(2, 'Infrastructure & Asset Identification', 'Visibility & Awareness', ARRAY['L1','L2'], ARRAY['Asset Inventory Console','OS Comparison Lab','Process Baseline Viewer'], 'Endpoint & OS Identification Lab', ARRAY['Asset Inventory Console','Process Baseline Viewer'], 'SXL-M02-Infrastructure-Asset-Identification.pptx', 'SXL-LAB02-Endpoint-OS-Identification.pdf'),
(3, 'Network Monitoring Foundations', 'Visibility & Awareness', ARRAY['L1','L2'], ARRAY['Network Topology Console','Traffic Pattern Analyzer','Protocol Baseline Viewer'], 'Network Traffic Analysis Lab', ARRAY['Network Topology Console','Traffic Pattern Analyzer'], 'SXL-M03-Network-Monitoring-Foundations.pptx', 'SXL-LAB03-Network-Traffic-Analysis.pdf'),
(4, 'Control & Threat Baseline', 'Visibility & Awareness', ARRAY['L1','L2','L3'], ARRAY['Risk Assessment Console','CIA Impact Analyzer','Attack Surface Mapper'], 'Risk-Control-Threat Mapping Lab', ARRAY['Risk Assessment Console','CIA Impact Analyzer'], 'SXL-M04-Control-Threat-Baseline.pptx', 'SXL-LAB04-Risk-Control-Threat-Mapping.pdf'),
(5, 'Adversary Modeling', 'Visibility & Awareness', ARRAY['L1','L2','L3'], ARRAY['Malware Behavior Sandbox','Phishing Analysis Console','Credential Attack Visualizer'], 'Adversary Behavior Recognition Lab', ARRAY['Malware Behavior Sandbox','Phishing Analysis Console'], 'SXL-M05-Adversary-Modeling.pptx', 'SXL-LAB05-Adversary-Behavior-Recognition.pdf'),
(6, 'Log Literacy & Evidence Recognition', 'Visibility & Awareness', ARRAY['L1','L2'], ARRAY['Log Structure Analyzer','Event Classification Engine','Evidence Chain Builder'], 'Log Parsing & Evidence Chain Lab', ARRAY['Log Structure Analyzer','Evidence Chain Builder'], 'SXL-M06-Log-Literacy-Evidence-Recognition.pptx', 'SXL-LAB06-Log-Parsing-Evidence-Chain.pdf'),
(7, 'Endpoint Log Investigation', 'Detection & Triage', ARRAY['L1','L2'], ARRAY['Windows Event Viewer Console','Linux Log Parser','Auth Pattern Analyzer'], 'Endpoint Auth Log Investigation Lab', ARRAY['Windows Event Viewer Console','Linux Log Parser'], 'SXL-M07-Endpoint-Log-Investigation.pptx', 'SXL-LAB07-Endpoint-Auth-Investigation.pdf'),
(8, 'Network-Based Detection', 'Detection & Triage', ARRAY['L1','L2'], ARRAY['Firewall Log Console','DNS Query Analyzer','Traffic Flow Investigator'], 'Network Detection & C2 Hunting Lab', ARRAY['Firewall Log Console','DNS Query Analyzer'], 'SXL-M08-Network-Based-Detection.pptx', 'SXL-LAB08-Network-Detection-C2-Hunting.pdf'),
(9, 'Central Detection Engine (SIEM)', 'Detection & Triage', ARRAY['L1','L2','L3'], ARRAY['SIEM Dashboard Console','Correlation Rule Viewer','Alert Queue Manager'], 'SIEM Operations & Alert Triage Lab', ARRAY['SIEM Dashboard Console','Alert Queue Manager'], 'SXL-M09-Central-Detection-Engine-SIEM.pptx', 'SXL-LAB09-SIEM-Operations-Alert-Triage.pdf'),
(10, 'SOC Governance & Workflow', 'Detection & Triage', ARRAY['L1','L2','L3','Architect'], ARRAY['Shift Operations Console','SLA Tracker','Handover Documentation System'], 'SOC Shift Operations & SLA Lab', ARRAY['Shift Operations Console','SLA Tracker'], 'SXL-M10-SOC-Governance-Workflow.pptx', 'SXL-LAB10-SOC-Shift-Operations-SLA.pdf'),
(11, 'Alert Triage & Classification', 'Detection & Triage', ARRAY['L1'], ARRAY['Triage Workbench','Classification Matrix','Escalation Flow Console'], 'Alert Triage Classification Lab', ARRAY['Triage Workbench','Escalation Flow Console'], 'SXL-M11-Alert-Triage-Classification.pptx', 'SXL-LAB11-Alert-Triage-Classification.pdf'),
(12, 'Endpoint Containment & EDR', 'Detection & Triage', ARRAY['L1','L2'], ARRAY['EDR Investigation Console','Process Tree Analyzer','Timeline Reconstruction Engine'], 'EDR Investigation & Containment Lab', ARRAY['EDR Investigation Console','Process Tree Analyzer'], 'SXL-M12-Endpoint-Containment-EDR.pptx', 'SXL-LAB12-EDR-Investigation-Containment.pdf'),
(13, 'Threat Intelligence & MITRE', 'Response & Governance', ARRAY['L2','L3'], ARRAY['ATT&CK Navigator Console','IOC Correlation Engine','Threat Intel Platform'], 'Threat Intel & ATT&CK Mapping Lab', ARRAY['ATT&CK Navigator Console','IOC Correlation Engine'], 'SXL-M13-Threat-Intelligence-MITRE.pptx', 'SXL-LAB13-Threat-Intel-ATTCK-Mapping.pdf'),
(14, 'Incident Response Lifecycle', 'Response & Governance', ARRAY['L1','L2','L3'], ARRAY['IR Playbook Console','Evidence Collection System','Stakeholder Communication Hub'], 'Incident Response Lifecycle Execution Lab', ARRAY['IR Playbook Console','Evidence Collection System'], 'SXL-M14-Incident-Response-Lifecycle.pptx', 'SXL-LAB14-IR-Lifecycle-Execution.pdf'),
(15, 'Response Automation & SOAR', 'Response & Governance', ARRAY['L2','L3'], ARRAY['SOAR Operations Console','Playbook Execution Engine','Automation Impact Analyzer'], 'SOAR Playbook Execution Lab', ARRAY['SOAR Operations Console','Playbook Execution Engine'], 'SXL-M15-Response-Automation-SOAR.pptx', 'SXL-LAB15-SOAR-Playbook-Execution.pdf'),
(16, 'GRC & Compliance Alignment', 'Response & Governance', ARRAY['L2','L3','Architect'], ARRAY['Compliance Dashboard','Regulatory Timer Console','Audit Evidence Generator'], 'GRC Compliance & Reporting Lab', ARRAY['Compliance Dashboard','Regulatory Timer Console'], 'SXL-M16-GRC-Compliance-Alignment.pptx', 'SXL-LAB16-GRC-Compliance-Reporting.pdf'),
(17, 'Multi-Incident Stress Handling', 'Response & Governance', ARRAY['L1','L2','L3'], ARRAY['Multi-Incident Console','Cross-Tool Investigation Platform','Business Impact Calculator'], 'Multi-Incident Pressure Simulation Lab', ARRAY['Multi-Incident Console','Business Impact Calculator'], 'SXL-M17-Multi-Incident-Stress-Handling.pptx', 'SXL-LAB17-Multi-Incident-Pressure-Simulation.pdf'),
(18, 'Full SOC Shift Execution', 'Operational Validation', ARRAY['L1','L2'], ARRAY['Live SOC Simulator','Workload Pressure Engine','Communication Center'], 'Full SOC Shift Simulation Lab', ARRAY['Live SOC Simulator','Communication Center'], 'SXL-M18-Full-SOC-Shift-Execution.pptx', 'SXL-LAB18-Full-SOC-Shift-Simulation.pdf'),
(19, 'Analyst Readiness Benchmarking', 'Operational Validation', ARRAY['L1','L2','L3','Architect'], ARRAY['Assessment Operations Platform','Benchmark Console','Readiness Scorecard'], 'Analyst Readiness Assessment Lab', ARRAY['Assessment Operations Platform','Readiness Scorecard'], 'SXL-M19-Analyst-Readiness-Benchmarking.pptx', 'SXL-LAB19-Analyst-Readiness-Assessment.pdf');
