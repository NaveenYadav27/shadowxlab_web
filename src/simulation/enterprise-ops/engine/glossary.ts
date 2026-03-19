// Global Term Glossary & Vendor Links
// Hover tooltips for ITIL/GRC/NIST terms, clickable links for tools & frameworks

export interface GlossaryTerm {
  term: string;
  definition: string;
  category: 'itsm' | 'grc' | 'security' | 'framework' | 'general';
}

export interface VendorLink {
  name: string;
  url: string;
  category: 'tool' | 'framework' | 'certification';
}

export const glossaryTerms: Record<string, GlossaryTerm> = {
  // ITSM Terms
  'SLA': { term: 'SLA', definition: 'Service Level Agreement — A commitment between a service provider and client defining expected service quality, availability, and response times.', category: 'itsm' },
  'MTTR': { term: 'MTTR', definition: 'Mean Time to Resolve — Average time taken to fully resolve an incident from detection to closure.', category: 'itsm' },
  'MTBF': { term: 'MTBF', definition: 'Mean Time Between Failures — Average time between system breakdowns, indicating reliability.', category: 'itsm' },
  'CAB': { term: 'CAB', definition: 'Change Advisory Board — A group that evaluates, prioritizes, and authorizes changes to minimize risk.', category: 'itsm' },
  'CMDB': { term: 'CMDB', definition: 'Configuration Management Database — A repository storing information about IT assets and their relationships.', category: 'itsm' },
  'CI': { term: 'CI', definition: 'Configuration Item — Any component (server, application, network device) tracked in the CMDB.', category: 'itsm' },
  'P1': { term: 'P1', definition: 'Priority 1 — Highest priority incident indicating critical business impact requiring immediate response.', category: 'itsm' },
  'P2': { term: 'P2', definition: 'Priority 2 — High priority incident with significant business impact requiring urgent attention.', category: 'itsm' },
  'Incident': { term: 'Incident', definition: 'An unplanned interruption or reduction in the quality of an IT service (ITIL definition).', category: 'itsm' },
  'Problem': { term: 'Problem', definition: 'The underlying root cause of one or more incidents. Problem management seeks to prevent recurrence.', category: 'itsm' },
  'Change Request': { term: 'Change Request', definition: 'A formal proposal to modify any IT infrastructure component, following defined approval workflows.', category: 'itsm' },
  'Service Request': { term: 'Service Request', definition: 'A user request for information, advice, standard change, or access to an IT service.', category: 'itsm' },
  'Escalation': { term: 'Escalation', definition: 'Moving an incident or issue to a higher support tier or management level when SLA or resolution is at risk.', category: 'itsm' },
  'Knowledge Base': { term: 'Knowledge Base', definition: 'A centralized repository of solutions, workarounds, and procedures for resolving known issues.', category: 'itsm' },

  // GRC Terms
  'GRC': { term: 'GRC', definition: 'Governance, Risk, and Compliance — An integrated approach to managing organizational governance, enterprise risk, and regulatory compliance.', category: 'grc' },
  'Risk Score': { term: 'Risk Score', definition: 'A quantified measure of risk calculated from likelihood × impact, used to prioritize risk treatment.', category: 'grc' },
  'Risk Treatment': { term: 'Risk Treatment', definition: 'The approach to handling identified risks: Mitigate, Accept, Transfer, or Avoid (MATA framework).', category: 'grc' },
  'Audit Finding': { term: 'Audit Finding', definition: 'A control deficiency or non-conformity identified during an internal or external audit requiring remediation.', category: 'grc' },
  'Control': { term: 'Control', definition: 'A measure that modifies risk — can be preventive, detective, or corrective in nature.', category: 'grc' },
  'Compliance Score': { term: 'Compliance Score', definition: 'A percentage measuring adherence to applicable regulatory and framework requirements.', category: 'grc' },
  'DSAR': { term: 'DSAR', definition: 'Data Subject Access Request — A request by an individual to access, correct, or delete their personal data under privacy regulations.', category: 'grc' },
  'Risk Register': { term: 'Risk Register', definition: 'A structured document listing all identified risks, their assessments, owners, and treatment plans.', category: 'grc' },
  'Risk Appetite': { term: 'Risk Appetite', definition: 'The level and type of risk an organization is willing to accept in pursuit of its objectives.', category: 'grc' },
  'Remediation Plan': { term: 'Remediation Plan', definition: 'A documented plan to address and resolve an identified finding, vulnerability, or risk.', category: 'grc' },
  'Evidence': { term: 'Evidence', definition: 'Documentation, logs, or artifacts proving that a control is operating effectively, required for audit closure.', category: 'grc' },
  'Vendor Risk': { term: 'Vendor Risk', definition: 'Risk arising from third-party service providers who may have access to sensitive data or critical systems.', category: 'grc' },

  // Security Terms
  'CVSS': { term: 'CVSS', definition: 'Common Vulnerability Scoring System — A standardized framework for rating the severity of security vulnerabilities (0-10 scale).', category: 'security' },
  'CVE': { term: 'CVE', definition: 'Common Vulnerabilities and Exposures — A publicly available dictionary of known cybersecurity vulnerabilities with unique identifiers.', category: 'security' },
  'VAPT': { term: 'VAPT', definition: 'Vulnerability Assessment and Penetration Testing — A comprehensive security testing approach combining automated scanning with manual exploitation.', category: 'security' },
  'Zero-Day': { term: 'Zero-Day', definition: 'A vulnerability that is unknown to the vendor and has no available patch, making it highly dangerous.', category: 'security' },
  'RCE': { term: 'RCE', definition: 'Remote Code Execution — A vulnerability allowing an attacker to execute arbitrary code on a target system remotely.', category: 'security' },
  'Patch Management': { term: 'Patch Management', definition: 'The process of identifying, acquiring, testing, and deploying software updates to fix vulnerabilities.', category: 'security' },
  'SOC': { term: 'SOC', definition: 'Security Operations Center — A centralized unit that monitors, detects, and responds to cybersecurity incidents 24/7.', category: 'security' },
  'SIEM': { term: 'SIEM', definition: 'Security Information and Event Management — Technology that aggregates and analyzes security logs for threat detection.', category: 'security' },
  'WAF': { term: 'WAF', definition: 'Web Application Firewall — A security solution that filters and monitors HTTP traffic to protect web applications from attacks.', category: 'security' },
  'IDS/IPS': { term: 'IDS/IPS', definition: 'Intrusion Detection/Prevention System — Network security tools that detect and optionally block malicious activity.', category: 'security' },
  'Threat Intelligence': { term: 'Threat Intelligence', definition: 'Evidence-based knowledge about existing or emerging threats to inform security decisions.', category: 'security' },
};

export const vendorLinks: Record<string, VendorLink> = {
  // ITSM Tools
  'ServiceNow': { name: 'ServiceNow', url: 'https://www.servicenow.com', category: 'tool' },
  'Jira Service Management': { name: 'Jira Service Management', url: 'https://www.atlassian.com/software/jira/service-management', category: 'tool' },
  'BMC Remedy': { name: 'BMC Remedy', url: 'https://www.bmc.com/it-solutions/remedy-itsm.html', category: 'tool' },
  'BMC Helix': { name: 'BMC Helix', url: 'https://www.bmc.com/it-solutions/bmc-helix.html', category: 'tool' },
  'Freshservice': { name: 'Freshservice', url: 'https://freshservice.com', category: 'tool' },
  'Zendesk': { name: 'Zendesk', url: 'https://www.zendesk.com', category: 'tool' },
  'ManageEngine': { name: 'ManageEngine', url: 'https://www.manageengine.com', category: 'tool' },
  'Device42': { name: 'Device42', url: 'https://www.device42.com', category: 'tool' },
  'Lansweeper': { name: 'Lansweeper', url: 'https://www.lansweeper.com', category: 'tool' },
  'SolarWinds': { name: 'SolarWinds', url: 'https://www.solarwinds.com', category: 'tool' },

  // Security / VAPT Tools
  'Nessus': { name: 'Nessus', url: 'https://www.tenable.com/products/nessus', category: 'tool' },
  'Qualys': { name: 'Qualys', url: 'https://www.qualys.com', category: 'tool' },
  'OpenVAS': { name: 'OpenVAS', url: 'https://www.openvas.org', category: 'tool' },
  'Rapid7 InsightVM': { name: 'Rapid7 InsightVM', url: 'https://www.rapid7.com/products/insightvm', category: 'tool' },
  'Rapid7': { name: 'Rapid7', url: 'https://www.rapid7.com', category: 'tool' },
  'Tenable.io': { name: 'Tenable.io', url: 'https://www.tenable.com/products/tenable-io', category: 'tool' },
  'Nuclei': { name: 'Nuclei', url: 'https://nuclei.projectdiscovery.io', category: 'tool' },
  'Burp Suite': { name: 'Burp Suite', url: 'https://portswigger.net/burp', category: 'tool' },
  'Metasploit': { name: 'Metasploit', url: 'https://www.metasploit.com', category: 'tool' },
  'Wireshark': { name: 'Wireshark', url: 'https://www.wireshark.org', category: 'tool' },
  'Nmap': { name: 'Nmap', url: 'https://nmap.org', category: 'tool' },

  // GRC Tools
  'RSA Archer': { name: 'RSA Archer', url: 'https://www.archerirm.com', category: 'tool' },
  'MetricStream': { name: 'MetricStream', url: 'https://www.metricstream.com', category: 'tool' },
  'OneTrust': { name: 'OneTrust', url: 'https://www.onetrust.com', category: 'tool' },
  'LogicGate': { name: 'LogicGate', url: 'https://www.logicgate.com', category: 'tool' },
  'AuditBoard': { name: 'AuditBoard', url: 'https://www.auditboard.com', category: 'tool' },
  'TrustArc': { name: 'TrustArc', url: 'https://trustarc.com', category: 'tool' },
  'BigID': { name: 'BigID', url: 'https://bigid.com', category: 'tool' },
  'Securiti.ai': { name: 'Securiti.ai', url: 'https://securiti.ai', category: 'tool' },
  'Workiva': { name: 'Workiva', url: 'https://www.workiva.com', category: 'tool' },
  'Galvanize (Diligent)': { name: 'Galvanize (Diligent)', url: 'https://www.diligent.com', category: 'tool' },
  'TeamMate+': { name: 'TeamMate+', url: 'https://www.wolterskluwer.com/en/solutions/teammate-audit', category: 'tool' },

  // DevOps Tools
  'Jenkins': { name: 'Jenkins', url: 'https://www.jenkins.io', category: 'tool' },
  'Ansible': { name: 'Ansible', url: 'https://www.ansible.com', category: 'tool' },
  'Azure DevOps': { name: 'Azure DevOps', url: 'https://azure.microsoft.com/en-us/products/devops', category: 'tool' },
  'Jira': { name: 'Jira', url: 'https://www.atlassian.com/software/jira', category: 'tool' },

  // Frameworks
  'ITIL 4': { name: 'ITIL 4', url: 'https://www.axelos.com/certifications/itil-service-management', category: 'framework' },
  'COBIT 2019': { name: 'COBIT 2019', url: 'https://www.isaca.org/resources/cobit', category: 'framework' },
  'COBIT': { name: 'COBIT', url: 'https://www.isaca.org/resources/cobit', category: 'framework' },
  'ISO 27001': { name: 'ISO 27001', url: 'https://www.iso.org/standard/27001', category: 'framework' },
  'ISO 20000': { name: 'ISO 20000', url: 'https://www.iso.org/standard/70636.html', category: 'framework' },
  'ISO 27701': { name: 'ISO 27701', url: 'https://www.iso.org/standard/71670.html', category: 'framework' },
  'ISO 19770': { name: 'ISO 19770', url: 'https://www.iso.org/standard/68531.html', category: 'framework' },
  'NIST CSF': { name: 'NIST CSF', url: 'https://www.nist.gov/cyberframework', category: 'framework' },
  'NIST SP 800-40': { name: 'NIST SP 800-40', url: 'https://csrc.nist.gov/publications/detail/sp/800-40/rev-4/final', category: 'framework' },
  'CIS Controls v8': { name: 'CIS Controls v8', url: 'https://www.cisecurity.org/controls/v8', category: 'framework' },
  'OWASP Testing Guide': { name: 'OWASP Testing Guide', url: 'https://owasp.org/www-project-web-security-testing-guide/', category: 'framework' },
  'SOC 2': { name: 'SOC 2', url: 'https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2', category: 'framework' },
  'GDPR': { name: 'GDPR', url: 'https://gdpr.eu', category: 'framework' },
  'PCI-DSS': { name: 'PCI-DSS', url: 'https://www.pcisecuritystandards.org', category: 'framework' },
  'HIPAA': { name: 'HIPAA', url: 'https://www.hhs.gov/hipaa/index.html', category: 'framework' },
  'COSO ERM': { name: 'COSO ERM', url: 'https://www.coso.org/guidance-on-ic', category: 'framework' },
  'SAFe': { name: 'SAFe', url: 'https://scaledagileframework.com', category: 'framework' },
  'DevOps': { name: 'DevOps', url: 'https://www.atlassian.com/devops', category: 'framework' },
  'CCPA/CPRA': { name: 'CCPA/CPRA', url: 'https://oag.ca.gov/privacy/ccpa', category: 'framework' },
  'NIST Privacy Framework': { name: 'NIST Privacy Framework', url: 'https://www.nist.gov/privacy-framework', category: 'framework' },

  // Certifications
  'CEH': { name: 'CEH', url: 'https://www.eccouncil.org/programs/certified-ethical-hacker-ceh/', category: 'certification' },
  'CRISC': { name: 'CRISC', url: 'https://www.isaca.org/credentialing/crisc', category: 'certification' },
  'CISA': { name: 'CISA', url: 'https://www.isaca.org/credentialing/cisa', category: 'certification' },
  'CISSP': { name: 'CISSP', url: 'https://www.isc2.org/certifications/cissp', category: 'certification' },
  'CIPP/E': { name: 'CIPP/E', url: 'https://iapp.org/certify/cipp/europe/', category: 'certification' },
  'CIPM': { name: 'CIPM', url: 'https://iapp.org/certify/cipm/', category: 'certification' },
  'CIPT': { name: 'CIPT', url: 'https://iapp.org/certify/cipt/', category: 'certification' },
  'CompTIA Security+': { name: 'CompTIA Security+', url: 'https://www.comptia.org/certifications/security', category: 'certification' },
  'CompTIA A+': { name: 'CompTIA A+', url: 'https://www.comptia.org/certifications/a', category: 'certification' },
  'CySA+': { name: 'CySA+', url: 'https://www.comptia.org/certifications/cybersecurity-analyst', category: 'certification' },
  'ITIL 4 Foundation': { name: 'ITIL 4 Foundation', url: 'https://www.axelos.com/certifications/itil-service-management/itil-4-foundation', category: 'certification' },
  'ITIL 4 Managing Professional': { name: 'ITIL 4 Managing Professional', url: 'https://www.axelos.com/certifications/itil-service-management/managing-professional', category: 'certification' },
  'PMP': { name: 'PMP', url: 'https://www.pmi.org/certifications/project-management-pmp', category: 'certification' },
  'PRINCE2': { name: 'PRINCE2', url: 'https://www.axelos.com/certifications/prince2', category: 'certification' },
  'GRCP': { name: 'GRCP', url: 'https://www.oceg.org/certifications/grcp/', category: 'certification' },
  'ServiceNow CSA': { name: 'ServiceNow CSA', url: 'https://nowlearning.servicenow.com/lxp/en/credentials/certified-system-administrator', category: 'certification' },
  'ServiceNow CIS-ITSM': { name: 'ServiceNow CIS-ITSM', url: 'https://nowlearning.servicenow.com/lxp/en/credentials/certified-implementation-specialist', category: 'certification' },
  'Qualys Certified Specialist': { name: 'Qualys Certified Specialist', url: 'https://www.qualys.com/training/', category: 'certification' },
  'CGRC (ISC²)': { name: 'CGRC (ISC²)', url: 'https://www.isc2.org/certifications/cgrc', category: 'certification' },
  'HDI Support Center Analyst': { name: 'HDI Support Center Analyst', url: 'https://www.thinkhdi.com/education/courses/support-center-analyst', category: 'certification' },
  'ISO 27001 Lead Auditor': { name: 'ISO 27001 Lead Auditor', url: 'https://pecb.com/en/education-and-certification-for-individuals/iso-iec-27001/iso-iec-27001-lead-auditor', category: 'certification' },
  'ISO 27701 Lead Implementer': { name: 'ISO 27701 Lead Implementer', url: 'https://pecb.com/en/education-and-certification-for-individuals/iso-iec-27701', category: 'certification' },
  'ITAM Foundation': { name: 'ITAM Foundation', url: 'https://www.iaitam.org/certifications', category: 'certification' },
  'CIA': { name: 'CIA', url: 'https://www.theiia.org/en/certifications/cia/', category: 'certification' },
  'DPO Certification': { name: 'DPO Certification', url: 'https://iapp.org/certify/', category: 'certification' },
};

// Find matching terms/links in a text string
export function findTermsInText(text: string): { term: string; definition: string; startIndex: number }[] {
  const found: { term: string; definition: string; startIndex: number }[] = [];
  const sortedTerms = Object.keys(glossaryTerms).sort((a, b) => b.length - a.length);
  
  for (const termKey of sortedTerms) {
    const regex = new RegExp(`\\b${termKey.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
    let match;
    while ((match = regex.exec(text)) !== null) {
      found.push({
        term: termKey,
        definition: glossaryTerms[termKey].definition,
        startIndex: match.index,
      });
    }
  }
  
  return found.sort((a, b) => a.startIndex - b.startIndex);
}

export function getVendorUrl(name: string): string | null {
  return vendorLinks[name]?.url || null;
}
