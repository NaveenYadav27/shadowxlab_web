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
  // ── ITSM Terms ──
  'SLA': { term: 'SLA', definition: 'Service Level Agreement — A commitment between a service provider and client defining expected service quality, availability, and response times.', category: 'itsm' },
  'MTTR': { term: 'MTTR', definition: 'Mean Time to Resolve — Average time taken to fully resolve an incident from detection to closure.', category: 'itsm' },
  'MTTD': { term: 'MTTD', definition: 'Mean Time to Detect — Average time from when a threat occurs to when it is identified by security monitoring.', category: 'security' },
  'MTBF': { term: 'MTBF', definition: 'Mean Time Between Failures — Average time between system breakdowns, indicating reliability.', category: 'itsm' },
  'CAB': { term: 'CAB', definition: 'Change Advisory Board — A group that evaluates, prioritizes, and authorizes changes to minimize risk.', category: 'itsm' },
  'CMDB': { term: 'CMDB', definition: 'Configuration Management Database — A repository storing information about IT assets (CIs) and their relationships, enabling impact analysis and change management.', category: 'itsm' },
  'CI': { term: 'CI', definition: 'Configuration Item — Any component (server, application, network device, database) tracked in the CMDB with attributes like owner, environment, and criticality.', category: 'itsm' },
  'P1': { term: 'P1', definition: 'Priority 1 — Highest priority incident indicating critical business impact requiring immediate response (typically 15-minute SLA).', category: 'itsm' },
  'P2': { term: 'P2', definition: 'Priority 2 — High priority incident with significant business impact requiring urgent attention (typically 1-hour SLA).', category: 'itsm' },
  'P3': { term: 'P3', definition: 'Priority 3 — Medium priority incident with moderate business impact, handled during normal business hours.', category: 'itsm' },
  'Incident': { term: 'Incident', definition: 'An unplanned interruption or reduction in the quality of an IT service (ITIL definition). Incidents restore normal service; problems address root cause.', category: 'itsm' },
  'Problem': { term: 'Problem', definition: 'The underlying root cause of one or more incidents. Problem management seeks to prevent recurrence through root cause analysis.', category: 'itsm' },
  'Change Request': { term: 'Change Request', definition: 'A formal proposal to modify any IT infrastructure component, following defined approval workflows (Normal, Standard, or Emergency).', category: 'itsm' },
  'Service Request': { term: 'Service Request', definition: 'A user request for information, advice, standard change, or access to an IT service — not an incident.', category: 'itsm' },
  'Escalation': { term: 'Escalation', definition: 'Moving an incident or issue to a higher support tier (functional) or management level (hierarchical) when SLA or resolution is at risk.', category: 'itsm' },
  'Knowledge Base': { term: 'Knowledge Base', definition: 'A centralized repository of solutions, workarounds, and procedures for resolving known issues efficiently.', category: 'itsm' },
  'ITIL': { term: 'ITIL', definition: 'Information Technology Infrastructure Library — A framework of best practices for IT service management, now in version 4.', category: 'itsm' },
  'OLA': { term: 'OLA', definition: 'Operational Level Agreement — An internal agreement between IT teams defining responsibilities and timelines for supporting SLAs.', category: 'itsm' },
  'KEDB': { term: 'KEDB', definition: 'Known Error Database — A database of known errors and their workarounds, used to speed up incident resolution.', category: 'itsm' },
  'RCA': { term: 'RCA', definition: 'Root Cause Analysis — A systematic process for identifying the fundamental cause of incidents or problems.', category: 'itsm' },
  'RFC': { term: 'RFC', definition: 'Request for Change — The formal document submitted to the CAB proposing a change to IT infrastructure.', category: 'itsm' },
  'SACM': { term: 'SACM', definition: 'Service Asset and Configuration Management — The ITIL process that maintains information about CIs and their relationships.', category: 'itsm' },
  'ServiceNow VR': { term: 'ServiceNow VR', definition: 'ServiceNow Vulnerability Response — A module that imports, prioritizes, and tracks remediation of vulnerabilities using CMDB context.', category: 'itsm' },

  // ── GRC Terms ──
  'GRC': { term: 'GRC', definition: 'Governance, Risk, and Compliance — An integrated approach to managing organizational governance, enterprise risk, and regulatory compliance.', category: 'grc' },
  'Risk Score': { term: 'Risk Score', definition: 'A quantified measure of risk calculated from likelihood × impact, used to prioritize risk treatment decisions.', category: 'grc' },
  'Risk Treatment': { term: 'Risk Treatment', definition: 'The approach to handling identified risks: Mitigate, Accept, Transfer, or Avoid (MATA framework).', category: 'grc' },
  'Audit Finding': { term: 'Audit Finding', definition: 'A control deficiency or non-conformity identified during an internal or external audit requiring documented remediation.', category: 'grc' },
  'Control': { term: 'Control', definition: 'A measure that modifies risk — can be preventive (stops threats), detective (identifies threats), or corrective (fixes damage).', category: 'grc' },
  'Compliance Score': { term: 'Compliance Score', definition: 'A percentage measuring adherence to applicable regulatory and framework requirements across all controls.', category: 'grc' },
  'DSAR': { term: 'DSAR', definition: 'Data Subject Access Request — A request by an individual to access, correct, or delete their personal data under GDPR/DPDP.', category: 'grc' },
  'Risk Register': { term: 'Risk Register', definition: 'A structured document listing all identified risks, their assessments, owners, treatment plans, and residual risk levels.', category: 'grc' },
  'Risk Appetite': { term: 'Risk Appetite', definition: 'The level and type of risk an organization is willing to accept in pursuit of its objectives, set by the board.', category: 'grc' },
  'Remediation Plan': { term: 'Remediation Plan', definition: 'A documented plan to address and resolve an identified finding, vulnerability, or risk within defined timelines.', category: 'grc' },
  'Evidence': { term: 'Evidence', definition: 'Documentation, logs, screenshots, or artifacts proving that a control is operating effectively — required for audit closure.', category: 'grc' },
  'Vendor Risk': { term: 'Vendor Risk', definition: 'Risk arising from third-party service providers who may have access to sensitive data or critical systems.', category: 'grc' },
  'CISO': { term: 'CISO', definition: 'Chief Information Security Officer — The executive responsible for an organization\'s information security strategy, policy, and operations.', category: 'grc' },
  'BIA': { term: 'BIA', definition: 'Business Impact Analysis — A process that identifies critical business functions and the impact of their disruption.', category: 'grc' },
  'RPO': { term: 'RPO', definition: 'Recovery Point Objective — The maximum acceptable amount of data loss measured in time (e.g., 4 hours = restore to 4 hours ago).', category: 'grc' },
  'RTO': { term: 'RTO', definition: 'Recovery Time Objective — The maximum acceptable time to restore a business function after a disruption.', category: 'grc' },
  'DPO': { term: 'DPO', definition: 'Data Protection Officer — A role mandated by GDPR/DPDP responsible for overseeing data protection strategy and compliance.', category: 'grc' },
  'DPDP Act': { term: 'DPDP Act', definition: 'Digital Personal Data Protection Act 2023 (India) — India\'s comprehensive data privacy law governing collection, processing, and storage of personal data.', category: 'grc' },
  'CERT-In': { term: 'CERT-In', definition: 'Indian Computer Emergency Response Team — India\'s nodal agency for cybersecurity incidents, mandating 6-hour breach reporting.', category: 'grc' },
  'RBI Cyber Framework': { term: 'RBI Cyber Framework', definition: 'Reserve Bank of India\'s Cyber Security Framework for banks — mandates SOC, VAPT, incident reporting, and board-level cyber governance.', category: 'grc' },
  'SEBI CSCRF': { term: 'SEBI CSCRF', definition: 'SEBI Cyber Security and Cyber Resilience Framework — Mandatory for stock exchanges, depositories, and market infrastructure institutions.', category: 'grc' },

  // ── Security / SOC Terms ──
  'CVSS': { term: 'CVSS', definition: 'Common Vulnerability Scoring System — A standardized framework for rating vulnerability severity on a 0-10 scale (Critical ≥9.0, High ≥7.0, Medium ≥4.0).', category: 'security' },
  'CVE': { term: 'CVE', definition: 'Common Vulnerabilities and Exposures — A publicly available dictionary of known cybersecurity vulnerabilities with unique identifiers (e.g., CVE-2024-21762).', category: 'security' },
  'VAPT': { term: 'VAPT', definition: 'Vulnerability Assessment and Penetration Testing — Combines automated scanning (VA) with manual exploitation (PT) to assess security posture comprehensively.', category: 'security' },
  'Zero-Day': { term: 'Zero-Day', definition: 'A vulnerability unknown to the vendor with no available patch — highest risk because no fix exists yet.', category: 'security' },
  'RCE': { term: 'RCE', definition: 'Remote Code Execution — A critical vulnerability allowing an attacker to run arbitrary code on a target system from across the network.', category: 'security' },
  'Patch Management': { term: 'Patch Management', definition: 'The process of identifying, acquiring, testing, and deploying software updates to fix vulnerabilities within SLA timelines.', category: 'security' },
  'SOC': { term: 'SOC', definition: 'Security Operations Center — A centralized unit staffed 24/7 that monitors, detects, investigates, and responds to cybersecurity incidents.', category: 'security' },
  'SIEM': { term: 'SIEM', definition: 'Security Information and Event Management — Platform that aggregates logs from across the enterprise, correlates events, and generates alerts for threats.', category: 'security' },
  'WAF': { term: 'WAF', definition: 'Web Application Firewall — A security control that inspects HTTP/HTTPS traffic and blocks common web attacks (SQLi, XSS, path traversal).', category: 'security' },
  'IDS/IPS': { term: 'IDS/IPS', definition: 'Intrusion Detection/Prevention System — Network security tools that detect (IDS) and optionally block (IPS) malicious network activity.', category: 'security' },
  'Threat Intelligence': { term: 'Threat Intelligence', definition: 'Evidence-based knowledge about existing or emerging threats — includes IOCs, TTPs, and threat actor profiles used to inform detection and response.', category: 'security' },
  'EDR': { term: 'EDR', definition: 'Endpoint Detection and Response — Security tool that monitors endpoints (laptops, servers) for suspicious activity, enabling investigation and containment.', category: 'security' },
  'XDR': { term: 'XDR', definition: 'Extended Detection and Response — Integrates detection across endpoints, network, cloud, and email into a single platform for correlated threat analysis.', category: 'security' },
  'SOAR': { term: 'SOAR', definition: 'Security Orchestration, Automation, and Response — Platform that automates repetitive SOC tasks like alert enrichment, containment, and ticket creation.', category: 'security' },
  'IOC': { term: 'IOC', definition: 'Indicator of Compromise — Observable artifacts (IPs, domains, file hashes) that indicate a system has been compromised or is under attack.', category: 'security' },
  'TTP': { term: 'TTP', definition: 'Tactics, Techniques, and Procedures — Describes how threat actors operate: their goals (tactics), methods (techniques), and specific implementations (procedures).', category: 'security' },
  'APT': { term: 'APT', definition: 'Advanced Persistent Threat — A sophisticated, well-resourced threat actor (often nation-state) that maintains long-term unauthorized access to a network.', category: 'security' },
  'MITRE ATT&CK': { term: 'MITRE ATT&CK', definition: 'A knowledge base of adversary tactics and techniques based on real-world observations — the industry standard for mapping and detecting threats.', category: 'security' },
  'Lateral Movement': { term: 'Lateral Movement', definition: 'Post-compromise technique where an attacker moves from one system to another within a network to access additional resources.', category: 'security' },
  'Privilege Escalation': { term: 'Privilege Escalation', definition: 'Gaining higher-level permissions than originally granted — from standard user to admin/root, enabling deeper system access.', category: 'security' },
  'DLP': { term: 'DLP', definition: 'Data Loss Prevention — Technology that detects and prevents unauthorized transmission of sensitive data outside the organization.', category: 'security' },
  'MFA': { term: 'MFA', definition: 'Multi-Factor Authentication — Requiring two or more verification factors (password + OTP + biometric) to authenticate a user.', category: 'security' },
  'IAM': { term: 'IAM', definition: 'Identity and Access Management — Framework of policies and technologies ensuring the right individuals access the right resources at the right times.', category: 'security' },
  'PAM': { term: 'PAM', definition: 'Privileged Access Management — Controls and monitors access to critical systems by users with elevated privileges (admins, service accounts).', category: 'security' },
  'NVD': { term: 'NVD', definition: 'National Vulnerability Database — NIST-maintained repository providing CVE details, CVSS scores, and affected software lists for vulnerability management.', category: 'security' },
  'CPE': { term: 'CPE', definition: 'Common Platform Enumeration — A structured naming scheme for IT products, used to match CVEs to installed software versions.', category: 'security' },
  'NSE': { term: 'NSE', definition: 'Nmap Scripting Engine — Lua-based scripting framework with 600+ scripts for vulnerability detection, brute force, and network discovery.', category: 'security' },
  'Meterpreter': { term: 'Meterpreter', definition: 'An advanced Metasploit payload providing interactive post-exploitation capabilities: file access, screenshots, pivoting, and credential harvesting.', category: 'security' },
  'Pivoting': { term: 'Pivoting', definition: 'Using a compromised host as a relay to access networks not directly reachable — proves insufficient network segmentation in VAPT.', category: 'security' },
  'IDOR': { term: 'IDOR', definition: 'Insecure Direct Object Reference — A web vulnerability where modifying a parameter (e.g., user_id=1002) exposes other users\' data.', category: 'security' },
  'SQLi': { term: 'SQLi', definition: 'SQL Injection — An attack that inserts malicious SQL queries into input fields to access or manipulate the database.', category: 'security' },
  'XSS': { term: 'XSS', definition: 'Cross-Site Scripting — An attack that injects malicious scripts into web pages viewed by other users, stealing sessions or data.', category: 'security' },
  'SSRF': { term: 'SSRF', definition: 'Server-Side Request Forgery — An attack that tricks a server into making requests to internal resources, bypassing firewalls.', category: 'security' },
  'PCAP': { term: 'PCAP', definition: 'Packet Capture — A file format storing captured network traffic data, used as forensic evidence in VAPT and incident response.', category: 'security' },
  'BPF': { term: 'BPF', definition: 'Berkeley Packet Filter — A syntax for filtering network packets during capture (e.g., "host 10.0.0.1 and port 443").', category: 'security' },
  'DMZ': { term: 'DMZ', definition: 'Demilitarized Zone — A network segment between the external internet and internal network, hosting public-facing services with restricted internal access.', category: 'security' },
  'VPN': { term: 'VPN', definition: 'Virtual Private Network — Encrypted tunnel providing secure remote access to corporate networks over the internet.', category: 'security' },
  'SSL VPN': { term: 'SSL VPN', definition: 'A VPN that uses SSL/TLS encryption for secure remote access — commonly targeted by attackers (e.g., FortiOS, Pulse Secure CVEs).', category: 'security' },
  'TLS': { term: 'TLS', definition: 'Transport Layer Security — Cryptographic protocol that provides secure communication over networks. TLS 1.2+ is the minimum acceptable version.', category: 'security' },
  'SMBv1': { term: 'SMBv1', definition: 'Server Message Block version 1 — A deprecated file-sharing protocol vulnerable to EternalBlue (WannaCry). Must be disabled on all systems.', category: 'security' },
  'RoE': { term: 'RoE', definition: 'Rules of Engagement — A formal document defining VAPT scope, boundaries, testing windows, and escalation procedures before testing begins.', category: 'security' },
  'PTES': { term: 'PTES', definition: 'Penetration Testing Execution Standard — A methodology covering pre-engagement through reporting for structured penetration testing.', category: 'security' },
  'OWASP': { term: 'OWASP', definition: 'Open Web Application Security Project — Provides the OWASP Top 10 and Testing Guide, the industry standard for web application security.', category: 'security' },
  'ASV': { term: 'ASV', definition: 'Approved Scanning Vendor — A PCI-DSS certified vendor authorized to perform quarterly external vulnerability scans for compliance.', category: 'security' },
  'VMDR': { term: 'VMDR', definition: 'Vulnerability Management, Detection, and Response — Qualys\'s platform for continuous vulnerability assessment and risk prioritization.', category: 'security' },
  'QID': { term: 'QID', definition: 'Qualys ID — A unique identifier for each Qualys detection check, mapping to CVEs and vendor advisories with severity scoring.', category: 'security' },
  'TruRisk': { term: 'TruRisk', definition: 'Qualys\'s risk scoring that combines CVSS with exploit availability, threat intelligence, and asset criticality for contextual prioritization.', category: 'security' },

  // ── Network & Infrastructure ──
  'BGP': { term: 'BGP', definition: 'Border Gateway Protocol — The routing protocol that makes internet routing decisions between autonomous systems.', category: 'general' },
  'VLAN': { term: 'VLAN', definition: 'Virtual LAN — A logical network segmentation that isolates traffic at Layer 2, used to separate departments and security zones.', category: 'general' },
  'ACL': { term: 'ACL', definition: 'Access Control List — A set of rules on network devices that permit or deny traffic based on source, destination, and protocol.', category: 'general' },
  'NAC': { term: 'NAC', definition: 'Network Access Control — Technology that enforces security policies on devices before allowing them to connect to the network.', category: 'security' },
  'DNS': { term: 'DNS', definition: 'Domain Name System — Translates domain names to IP addresses. DNS tunneling and poisoning are common attack vectors.', category: 'general' },
  'SNMP': { term: 'SNMP', definition: 'Simple Network Management Protocol — Used to monitor and manage network devices. v1/v2c transmit community strings in cleartext.', category: 'general' },
  'LDAP': { term: 'LDAP', definition: 'Lightweight Directory Access Protocol — Used to query and modify directory services like Active Directory for user authentication.', category: 'general' },
  'AD': { term: 'AD', definition: 'Active Directory — Microsoft\'s directory service for Windows networks, managing user accounts, computers, policies, and authentication.', category: 'general' },

  // ── Vulnerability Response ──
  'Vulnerable Item': { term: 'Vulnerable Item', definition: 'A specific instance of a vulnerability (CVE) on a specific asset (CI). The primary work record in ServiceNow VR — one CVE can create hundreds of VIs.', category: 'security' },
  'False Positive': { term: 'False Positive', definition: 'A scanner finding that incorrectly reports a vulnerability that doesn\'t exist — must be validated and documented before dismissal.', category: 'security' },
  'Accepted Risk': { term: 'Accepted Risk', definition: 'A formally documented decision (typically by CISO) to accept a vulnerability without remediation, with compensating controls.', category: 'grc' },
  'Remediation Task': { term: 'Remediation Task', definition: 'A structured work item assigned to fix a vulnerability, with SLA tracking, approval workflows, and retest verification.', category: 'itsm' },
  'VR Calculator': { term: 'VR Calculator', definition: 'A configurable scoring engine in ServiceNow VR that prioritizes vulnerabilities using CVSS, business criticality, and asset exposure.', category: 'itsm' },

  // ── Frameworks (abbreviated) ──
  'NIST CSF': { term: 'NIST CSF', definition: 'NIST Cybersecurity Framework — A risk-based framework with 5 functions: Identify, Protect, Detect, Respond, Recover.', category: 'framework' },
  'PCI-DSS': { term: 'PCI-DSS', definition: 'Payment Card Industry Data Security Standard — Requirements for organizations handling credit card data, including quarterly scanning and annual pen testing.', category: 'framework' },
  'ISO 27001': { term: 'ISO 27001', definition: 'International standard for Information Security Management Systems (ISMS). Annex A provides 93 controls across 4 themes.', category: 'framework' },
  'SOC 2': { term: 'SOC 2', definition: 'Service Organization Control 2 — An audit framework assessing trust service criteria: Security, Availability, Processing Integrity, Confidentiality, Privacy.', category: 'framework' },
  'CIS Controls': { term: 'CIS Controls', definition: 'Center for Internet Security Controls — 18 prioritized cybersecurity safeguards ranked by effectiveness for defending against common attacks.', category: 'framework' },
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
  'Nikto': { name: 'Nikto', url: 'https://github.com/sullo/nikto', category: 'tool' },
  'OWASP ZAP': { name: 'OWASP ZAP', url: 'https://www.zaproxy.org', category: 'tool' },
  'Greenbone': { name: 'Greenbone', url: 'https://www.greenbone.net', category: 'tool' },
  'CrowdStrike': { name: 'CrowdStrike', url: 'https://www.crowdstrike.com', category: 'tool' },
  'Splunk': { name: 'Splunk', url: 'https://www.splunk.com', category: 'tool' },
  'Palo Alto': { name: 'Palo Alto', url: 'https://www.paloaltonetworks.com', category: 'tool' },
  'Fortinet': { name: 'Fortinet', url: 'https://www.fortinet.com', category: 'tool' },
  'Okta': { name: 'Okta', url: 'https://www.okta.com', category: 'tool' },
  'Microsoft Sentinel': { name: 'Microsoft Sentinel', url: 'https://azure.microsoft.com/en-us/products/microsoft-sentinel', category: 'tool' },
  'Microsoft Defender': { name: 'Microsoft Defender', url: 'https://www.microsoft.com/en-us/security/business/microsoft-defender', category: 'tool' },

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
