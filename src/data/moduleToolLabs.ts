// ============================================================================
// Module Tool Labs — Maps each SOC module to open-source tools with
// concept simulators, explanations, and step-by-step installation guides.
// ============================================================================

export interface ToolLabStep {
  step: string;
  command?: string;
  expected?: string;
}

export interface ToolLabExercise {
  title: string;
  description: string;
  commands: string[];
  expectedOutcome: string;
}

export interface ModuleToolLab {
  toolName: string;
  toolIcon: string;
  category: string;
  conceptSimulator: {
    title: string;
    description: string;
    visualElements: string[];
    analystWorkflow: string;
  };
  explanation: {
    purpose: string;
    enterpriseUseCases: string[];
    roleInSOC: string;
    typicalWorkflow: string;
  };
  installation: {
    systemRequirements: string[];
    steps: ToolLabStep[];
    sampleCommands: string[];
    exercises: ToolLabExercise[];
  };
}

export interface ModuleToolLabMapping {
  moduleId: number;
  moduleTitle: string;
  tools: ModuleToolLab[];
}

export const moduleToolLabs: ModuleToolLabMapping[] = [
  // ── Module 1: Enterprise Context & SOC Mission ──
  {
    moduleId: 1,
    moduleTitle: "Enterprise Context & SOC Mission",
    tools: [
      {
        toolName: "Nmap",
        toolIcon: "Network",
        category: "Network & Visibility",
        conceptSimulator: {
          title: "Network Discovery Scanner",
          description: "Visualize how Nmap scans a network to discover hosts, open ports, and running services — the first step in building enterprise asset visibility.",
          visualElements: ["Host discovery sweep animation", "Port state indicators (open/closed/filtered)", "Service version fingerprinting results", "Network topology map from scan data"],
          analystWorkflow: "SOC analysts use network scanners to maintain an up-to-date inventory of assets. Understanding what exists on the network is the foundation of security operations."
        },
        explanation: {
          purpose: "Nmap (Network Mapper) is an open-source utility for network discovery and security auditing. It identifies hosts, services, operating systems, and vulnerabilities across enterprise networks.",
          enterpriseUseCases: ["Asset inventory and discovery", "Vulnerability pre-assessment", "Network segmentation validation", "Unauthorized device detection"],
          roleInSOC: "SOC teams use Nmap during initial reconnaissance and periodic audits to maintain visibility into the enterprise network. It helps identify shadow IT and rogue devices.",
          typicalWorkflow: "1. Define scan scope → 2. Execute host discovery → 3. Port scan active hosts → 4. Service/version detection → 5. Document findings in asset inventory"
        },
        installation: {
          systemRequirements: ["Linux (Ubuntu 20.04+ recommended), Windows 10+, or macOS", "Minimum 2GB RAM", "Network access to target ranges", "Root/admin privileges for SYN scans"],
          steps: [
            { step: "Install Nmap on Ubuntu/Debian", command: "sudo apt update && sudo apt install nmap -y", expected: "Nmap installed successfully" },
            { step: "Verify installation", command: "nmap --version", expected: "Nmap version 7.x output" },
            { step: "Run a basic host discovery scan", command: "nmap -sn 192.168.1.0/24", expected: "List of live hosts on the subnet" },
            { step: "Perform a service version scan", command: "nmap -sV -p 1-1000 <target-ip>", expected: "Open ports with service names and versions" },
            { step: "Save results to XML for analysis", command: "nmap -sV -oX scan_results.xml <target-ip>", expected: "XML file with structured scan data" }
          ],
          sampleCommands: [
            "nmap -sn 10.0.0.0/24              # Host discovery (ping sweep)",
            "nmap -sS -p 1-65535 <target>      # Full TCP SYN scan",
            "nmap -sV -sC <target>             # Service version + default scripts",
            "nmap -O <target>                  # OS detection",
            "nmap --script vuln <target>       # Vulnerability scan scripts"
          ],
          exercises: [
            {
              title: "Enterprise Asset Discovery",
              description: "Discover all active hosts on your local network and identify their operating systems.",
              commands: ["nmap -sn 192.168.1.0/24", "nmap -O <discovered-host>"],
              expectedOutcome: "A list of active hosts with OS fingerprints documented in your investigation notes."
            },
            {
              title: "Service Enumeration",
              description: "Identify all running services on a target host and assess potential attack surfaces.",
              commands: ["nmap -sV -sC -p- <target>"],
              expectedOutcome: "Complete service inventory with version numbers for vulnerability cross-referencing."
            }
          ]
        }
      }
    ]
  },

  // ── Module 2: Computers, Servers & Operating Systems ──
  {
    moduleId: 2,
    moduleTitle: "Computers, Servers & Operating Systems",
    tools: [
      {
        toolName: "htop",
        toolIcon: "Monitor",
        category: "System Monitoring",
        conceptSimulator: {
          title: "System Process Monitor",
          description: "Visualize real-time CPU, memory, and process activity on a system — the same view analysts use to detect anomalous resource consumption.",
          visualElements: ["CPU utilization bars per core", "Memory usage breakdown", "Process tree with PID hierarchy", "Resource spike indicators"],
          analystWorkflow: "Analysts monitor system resources to detect cryptominers, runaway processes, or malware consuming unusual CPU/memory."
        },
        explanation: {
          purpose: "htop is an interactive process viewer for Unix systems. It provides a real-time view of running processes, CPU usage, memory consumption, and system load.",
          enterpriseUseCases: ["Detecting resource-intensive malware", "Monitoring server health", "Identifying unauthorized processes", "Performance troubleshooting"],
          roleInSOC: "During endpoint investigation, analysts use htop to quickly identify suspicious processes consuming abnormal resources — a common indicator of cryptominers or backdoors.",
          typicalWorkflow: "1. SSH into target system → 2. Launch htop → 3. Sort by CPU/MEM → 4. Identify anomalous processes → 5. Investigate process tree → 6. Document findings"
        },
        installation: {
          systemRequirements: ["Linux (any distribution)", "Terminal access", "Basic command-line knowledge"],
          steps: [
            { step: "Install htop", command: "sudo apt install htop -y", expected: "htop installed successfully" },
            { step: "Launch htop", command: "htop", expected: "Interactive process viewer opens" },
            { step: "Sort by CPU usage", command: "Press F6, select PERCENT_CPU", expected: "Processes sorted by CPU consumption" },
            { step: "Filter processes", command: "Press F4, type process name", expected: "Filtered view showing matching processes" },
            { step: "View process tree", command: "Press F5", expected: "Hierarchical process tree displayed" }
          ],
          sampleCommands: [
            "htop                              # Launch interactive viewer",
            "htop -u username                  # Show processes for specific user",
            "htop -p 1234,5678                # Monitor specific PIDs",
            "htop --tree                       # Start in tree view mode"
          ],
          exercises: [
            {
              title: "Suspicious Process Detection",
              description: "Identify the top 5 CPU-consuming processes and determine if any are unexpected.",
              commands: ["htop", "ps aux --sort=-%cpu | head -10"],
              expectedOutcome: "List of top processes with justification for whether each is legitimate."
            }
          ]
        }
      },
      {
        toolName: "journalctl",
        toolIcon: "FileText",
        category: "System Monitoring",
        conceptSimulator: {
          title: "System Journal Explorer",
          description: "Navigate the systemd journal to find authentication events, service failures, and security-relevant system logs.",
          visualElements: ["Log timeline with severity colors", "Service-filtered log streams", "Authentication event highlights", "Boot session boundaries"],
          analystWorkflow: "Analysts query journalctl to investigate system events around the time of an incident — failed logins, service crashes, or kernel alerts."
        },
        explanation: {
          purpose: "journalctl is the command-line tool for querying the systemd journal. It provides structured access to all system logs including kernel, service, and authentication events.",
          enterpriseUseCases: ["Investigating failed SSH login attempts", "Tracking service restart patterns", "Analyzing boot-time events", "Correlating system events with alerts"],
          roleInSOC: "SOC analysts use journalctl during host-based investigations to find evidence of unauthorized access, privilege escalation, or service tampering.",
          typicalWorkflow: "1. Define time window → 2. Filter by service/unit → 3. Search for keywords → 4. Correlate with SIEM alerts → 5. Export evidence"
        },
        installation: {
          systemRequirements: ["Linux with systemd (Ubuntu 16.04+, CentOS 7+, Fedora)", "Root or sudo access for full log access"],
          steps: [
            { step: "Check journalctl is available", command: "journalctl --version", expected: "systemd version output" },
            { step: "View recent logs", command: "journalctl -n 50", expected: "Last 50 log entries" },
            { step: "Filter by time range", command: "journalctl --since '1 hour ago'", expected: "Logs from the last hour" },
            { step: "Filter SSH authentication logs", command: "journalctl -u ssh --since today", expected: "SSH service logs for today" },
            { step: "Search for failed logins", command: "journalctl | grep 'Failed password'", expected: "Failed authentication attempts" }
          ],
          sampleCommands: [
            "journalctl -u sshd --since '2024-01-01' --until '2024-01-02'",
            "journalctl -p err                 # Show only error-level messages",
            "journalctl -b -1                  # Logs from previous boot",
            "journalctl --output json-pretty   # JSON formatted output",
            "journalctl -f                     # Follow live log stream"
          ],
          exercises: [
            {
              title: "Authentication Event Investigation",
              description: "Find all failed SSH login attempts in the last 24 hours and identify source IPs.",
              commands: ["journalctl -u sshd --since '24 hours ago' | grep 'Failed'"],
              expectedOutcome: "Summary of failed login attempts with source IP addresses and timestamps."
            }
          ]
        }
      }
    ]
  },

  // ── Module 3: Networking (SOC View) ──
  {
    moduleId: 3,
    moduleTitle: "Networking (SOC View)",
    tools: [
      {
        toolName: "Wireshark",
        toolIcon: "Search",
        category: "Network & Visibility",
        conceptSimulator: {
          title: "Packet Capture Analyzer",
          description: "Capture and analyze network traffic at the packet level — understanding protocols, flows, and anomalies that indicate security threats.",
          visualElements: ["Live packet capture stream", "Protocol hierarchy statistics", "TCP stream reconstruction", "DNS query analysis panel"],
          analystWorkflow: "Network analysts capture traffic during incidents to identify C2 communication, data exfiltration, or lateral movement patterns."
        },
        explanation: {
          purpose: "Wireshark is the world's most popular network protocol analyzer. It captures and interactively browses network traffic, providing deep inspection of hundreds of protocols.",
          enterpriseUseCases: ["Network forensics during incidents", "Malware C2 traffic identification", "Data exfiltration detection", "Protocol compliance verification"],
          roleInSOC: "SOC analysts use Wireshark to deep-dive into suspicious network activity flagged by IDS/IPS or SIEM. Packet-level analysis reveals attacker techniques that high-level alerts cannot show.",
          typicalWorkflow: "1. Start capture on relevant interface → 2. Apply display filters → 3. Follow TCP/HTTP streams → 4. Extract artifacts → 5. Document IOCs"
        },
        installation: {
          systemRequirements: ["Linux, Windows 10+, or macOS", "4GB+ RAM recommended", "Network interface in promiscuous mode", "Root/admin for live captures"],
          steps: [
            { step: "Install Wireshark on Ubuntu", command: "sudo apt install wireshark -y", expected: "Wireshark installed" },
            { step: "Add user to wireshark group", command: "sudo usermod -aG wireshark $USER", expected: "User added to capture group" },
            { step: "Start a packet capture", command: "wireshark &", expected: "Wireshark GUI opens with interface list" },
            { step: "CLI capture with tshark", command: "sudo tshark -i eth0 -c 100 -w capture.pcap", expected: "100 packets captured to file" },
            { step: "Analyze capture file", command: "tshark -r capture.pcap -Y 'dns' -T fields -e dns.qry.name", expected: "DNS query names extracted" }
          ],
          sampleCommands: [
            "tshark -i eth0 -Y 'http.request'         # HTTP requests only",
            "tshark -r file.pcap -Y 'tcp.port==443'    # HTTPS traffic",
            "tshark -r file.pcap -z conv,tcp            # TCP conversations",
            "tshark -r file.pcap -Y 'dns.qry.name contains evil'  # Suspicious DNS"
          ],
          exercises: [
            {
              title: "DNS Exfiltration Detection",
              description: "Capture DNS traffic and identify unusually long domain names that may indicate DNS tunneling.",
              commands: ["sudo tshark -i eth0 -Y 'dns' -c 500 -w dns_capture.pcap", "tshark -r dns_capture.pcap -T fields -e dns.qry.name | awk '{ if (length($0) > 50) print }'"],
              expectedOutcome: "List of suspiciously long DNS queries that warrant investigation."
            }
          ]
        }
      }
    ]
  },

  // ── Module 4: Core Security Fundamentals ──
  {
    moduleId: 4,
    moduleTitle: "Core Security Fundamentals",
    tools: [
      {
        toolName: "Nmap (Security Scanning)",
        toolIcon: "Shield",
        category: "Network & Visibility",
        conceptSimulator: {
          title: "Attack Surface Scanner",
          description: "Map the attack surface of enterprise systems by identifying open ports, vulnerable services, and security misconfigurations.",
          visualElements: ["Port scan heatmap", "Vulnerability script results", "CVE cross-reference panel", "Risk severity indicators"],
          analystWorkflow: "Security teams regularly scan systems to identify exposed services that violate the principle of least privilege."
        },
        explanation: {
          purpose: "Using Nmap's vulnerability scanning scripts (NSE) to identify security weaknesses in enterprise infrastructure.",
          enterpriseUseCases: ["Attack surface mapping", "Compliance scanning", "Pre-penetration testing reconnaissance", "Firewall rule validation"],
          roleInSOC: "SOC teams use Nmap vulnerability scripts to validate that security controls are properly configured and no unauthorized services are exposed.",
          typicalWorkflow: "1. Define scope → 2. Run vulnerability scripts → 3. Analyze CVE findings → 4. Prioritize by risk → 5. Report to remediation team"
        },
        installation: {
          systemRequirements: ["Nmap installed (see Module 1)", "NSE script library updated"],
          steps: [
            { step: "Update NSE scripts", command: "sudo nmap --script-updatedb", expected: "Script database updated" },
            { step: "Run vulnerability scan", command: "nmap --script vuln <target>", expected: "Vulnerability scan results" },
            { step: "Check SSL/TLS configuration", command: "nmap --script ssl-enum-ciphers -p 443 <target>", expected: "Cipher suite analysis" },
            { step: "Detect known CVEs", command: "nmap --script vulners -sV <target>", expected: "CVE references for detected services" }
          ],
          sampleCommands: [
            "nmap --script vuln -p 80,443 <target>",
            "nmap --script ssl-heartbleed <target>",
            "nmap --script smb-vuln* <target>",
            "nmap --script http-enum <target>"
          ],
          exercises: [
            {
              title: "CIA Triad Validation Scan",
              description: "Scan a target system to identify vulnerabilities that threaten confidentiality, integrity, or availability.",
              commands: ["nmap --script vuln -sV <target>"],
              expectedOutcome: "Categorized vulnerability report mapped to CIA triad impact areas."
            }
          ]
        }
      }
    ]
  },

  // ── Module 5: Threat Landscape ──
  {
    moduleId: 5,
    moduleTitle: "Threat Landscape",
    tools: [
      {
        toolName: "MISP",
        toolIcon: "Globe",
        category: "Threat Intelligence",
        conceptSimulator: {
          title: "Threat Intelligence Platform",
          description: "Explore how threat intelligence platforms aggregate, correlate, and share indicators of compromise (IOCs) across organizations.",
          visualElements: ["IOC feed dashboard", "Threat event correlation graph", "MITRE ATT&CK mapping", "Sharing community indicators"],
          analystWorkflow: "Threat analysts use MISP to enrich alerts with threat context — matching observed IOCs against known attack campaigns."
        },
        explanation: {
          purpose: "MISP (Malware Information Sharing Platform) is an open-source threat intelligence platform for gathering, sharing, and correlating indicators of compromise.",
          enterpriseUseCases: ["IOC management and sharing", "Threat feed aggregation", "Incident enrichment", "Community threat intelligence"],
          roleInSOC: "SOC teams integrate MISP with SIEM to automatically enrich alerts with threat context, enabling faster triage and more accurate classification.",
          typicalWorkflow: "1. Ingest threat feeds → 2. Correlate with internal IOCs → 3. Create events for new threats → 4. Share with trusted communities → 5. Feed into SIEM rules"
        },
        installation: {
          systemRequirements: ["Ubuntu 22.04 LTS (recommended)", "4GB+ RAM, 20GB+ disk", "Python 3.8+", "MySQL/MariaDB"],
          steps: [
            { step: "Clone MISP installer", command: "git clone https://github.com/MISP/MISP.git /var/www/MISP", expected: "Repository cloned" },
            { step: "Run automated installer", command: "wget -O /tmp/INSTALL.sh https://raw.githubusercontent.com/MISP/MISP/2.4/INSTALL/INSTALL.sh && bash /tmp/INSTALL.sh", expected: "MISP installation begins" },
            { step: "Access MISP web interface", command: "Open https://localhost in browser", expected: "MISP login page" },
            { step: "Default credentials", command: "admin@admin.test / admin", expected: "Dashboard access" }
          ],
          sampleCommands: [
            "# MISP is primarily a web-based platform",
            "# API access via PyMISP:",
            "pip install pymisp",
            "from pymisp import PyMISP",
            "misp = PyMISP('https://misp-url', 'api-key', ssl=False)"
          ],
          exercises: [
            {
              title: "IOC Enrichment Exercise",
              description: "Create a MISP event with IOCs from a simulated phishing campaign and map to MITRE ATT&CK.",
              commands: ["# Use MISP web UI to create event", "# Add email, domain, and hash indicators"],
              expectedOutcome: "A structured threat event with ATT&CK technique mapping and sharing tags."
            }
          ]
        }
      }
    ]
  },

  // ── Module 6: Logs & Evidence ──
  {
    moduleId: 6,
    moduleTitle: "Logs & Evidence",
    tools: [
      {
        toolName: "Elasticsearch + Kibana",
        toolIcon: "Search",
        category: "SOC Monitoring",
        conceptSimulator: {
          title: "Log Analytics Platform",
          description: "Explore how enterprise log management platforms ingest, index, search, and visualize millions of log events for security monitoring.",
          visualElements: ["Log ingestion pipeline", "Kibana dashboard with visualizations", "Search query builder", "Alert rule configuration"],
          analystWorkflow: "Analysts use ELK to search through centralized logs, build detection queries, and create dashboards for continuous monitoring."
        },
        explanation: {
          purpose: "Elasticsearch is a distributed search engine for log data. Kibana provides visualization. Together (the ELK Stack) they form the backbone of many enterprise SIEM solutions.",
          enterpriseUseCases: ["Centralized log management", "Security event correlation", "Compliance audit trails", "Real-time monitoring dashboards"],
          roleInSOC: "The ELK Stack serves as the foundation for log-based threat detection. SOC teams build KQL queries and dashboards to monitor for suspicious patterns.",
          typicalWorkflow: "1. Configure log shipping → 2. Create index patterns → 3. Build search queries → 4. Create visualizations → 5. Set up alerting rules"
        },
        installation: {
          systemRequirements: ["Ubuntu 20.04+ or CentOS 7+", "8GB+ RAM (16GB recommended)", "Java 11+ (bundled with recent versions)", "50GB+ disk for log storage"],
          steps: [
            { step: "Import Elasticsearch GPG key", command: "wget -qO - https://artifacts.elastic.co/GPG-KEY-elasticsearch | sudo gpg --dearmor -o /usr/share/keyrings/elastic.gpg", expected: "GPG key imported" },
            { step: "Add Elasticsearch repository", command: "echo 'deb [signed-by=/usr/share/keyrings/elastic.gpg] https://artifacts.elastic.co/packages/8.x/apt stable main' | sudo tee /etc/apt/sources.list.d/elastic-8.x.list", expected: "Repository added" },
            { step: "Install Elasticsearch", command: "sudo apt update && sudo apt install elasticsearch -y", expected: "Elasticsearch installed" },
            { step: "Install Kibana", command: "sudo apt install kibana -y", expected: "Kibana installed" },
            { step: "Start services", command: "sudo systemctl enable --now elasticsearch kibana", expected: "Both services running" },
            { step: "Access Kibana", command: "Open http://localhost:5601 in browser", expected: "Kibana welcome page" }
          ],
          sampleCommands: [
            "curl -X GET 'localhost:9200/_cluster/health?pretty'",
            "curl -X GET 'localhost:9200/_cat/indices?v'",
            "# KQL in Kibana: event.action: 'logon-failed' AND source.ip: *",
            "# Create index pattern: Management → Index Patterns → Create"
          ],
          exercises: [
            {
              title: "Security Log Dashboard",
              description: "Ingest sample security logs and build a Kibana dashboard showing failed authentications by source IP.",
              commands: ["# Load sample data via Kibana → Add data → Sample security logs"],
              expectedOutcome: "A functioning dashboard with bar charts showing authentication failures over time."
            }
          ]
        }
      }
    ]
  },

  // ── Module 7–8: OS & Network Log Analysis ──
  {
    moduleId: 7,
    moduleTitle: "OS Log Analysis",
    tools: [
      {
        toolName: "Wazuh",
        toolIcon: "Shield",
        category: "SOC Monitoring",
        conceptSimulator: {
          title: "Host-Based Intrusion Detection",
          description: "Monitor endpoint security events, file integrity changes, and policy violations using a unified security platform.",
          visualElements: ["Agent dashboard with health status", "Security event timeline", "File integrity monitoring alerts", "Compliance check results"],
          analystWorkflow: "SOC analysts use Wazuh to monitor endpoint events centrally — detecting unauthorized file changes, suspicious processes, and policy violations."
        },
        explanation: {
          purpose: "Wazuh is an open-source security platform that provides unified XDR and SIEM protection. It offers host-based intrusion detection, file integrity monitoring, and compliance checking.",
          enterpriseUseCases: ["Endpoint detection and response", "File integrity monitoring", "Vulnerability detection", "Regulatory compliance (PCI DSS, GDPR, HIPAA)"],
          roleInSOC: "Wazuh agents deployed on endpoints feed security events to the central manager, which correlates alerts and triggers automated responses via active response modules.",
          typicalWorkflow: "1. Deploy agents → 2. Configure rules → 3. Monitor alerts → 4. Investigate events → 5. Tune detection rules"
        },
        installation: {
          systemRequirements: ["Ubuntu 20.04+ or CentOS 7+", "4GB+ RAM for manager", "Wazuh indexer requires 4GB+ RAM", "50GB+ disk"],
          steps: [
            { step: "Download Wazuh installer", command: "curl -sO https://packages.wazuh.com/4.7/wazuh-install.sh", expected: "Installer downloaded" },
            { step: "Run installation", command: "sudo bash wazuh-install.sh -a", expected: "All-in-one Wazuh installation complete" },
            { step: "Access Wazuh dashboard", command: "Open https://localhost:443 in browser", expected: "Wazuh login page" },
            { step: "Deploy agent on endpoint", command: "sudo dpkg -i wazuh-agent_4.7.0-1_amd64.deb", expected: "Agent installed and reporting" }
          ],
          sampleCommands: [
            "sudo systemctl status wazuh-manager",
            "sudo /var/ossec/bin/agent_control -l      # List agents",
            "sudo cat /var/ossec/logs/alerts/alerts.json | jq .",
            "sudo /var/ossec/bin/manage_agents          # Agent management"
          ],
          exercises: [
            {
              title: "File Integrity Monitoring",
              description: "Configure Wazuh FIM to monitor /etc/ and detect unauthorized configuration changes.",
              commands: ["# Edit /var/ossec/etc/ossec.conf → Add <directories>/etc</directories>", "sudo systemctl restart wazuh-manager"],
              expectedOutcome: "Alerts generated when files in /etc/ are modified, showing who changed what and when."
            }
          ]
        }
      }
    ]
  },

  {
    moduleId: 8,
    moduleTitle: "Network Logs & Traffic Analysis",
    tools: [
      {
        toolName: "Zeek",
        toolIcon: "Network",
        category: "Network Defense",
        conceptSimulator: {
          title: "Network Security Monitor",
          description: "Passively monitor network traffic to generate detailed connection logs, protocol analysis, and security-relevant metadata.",
          visualElements: ["Connection log table", "Protocol distribution chart", "DNS query analysis", "HTTP request timeline"],
          analystWorkflow: "Network analysts use Zeek logs to investigate lateral movement, C2 communications, and data exfiltration by analyzing connection metadata."
        },
        explanation: {
          purpose: "Zeek (formerly Bro) is a powerful network analysis framework that generates rich, structured logs from network traffic. Unlike packet capture, Zeek produces high-level protocol logs.",
          enterpriseUseCases: ["Network traffic analysis", "Intrusion detection", "Protocol compliance monitoring", "Forensic investigation support"],
          roleInSOC: "Zeek logs feed into SIEM platforms to enable network-based threat detection. Analysts query Zeek's conn.log, dns.log, and http.log during investigations.",
          typicalWorkflow: "1. Deploy on network tap/span → 2. Capture traffic → 3. Analyze generated logs → 4. Correlate with SIEM → 5. Identify anomalies"
        },
        installation: {
          systemRequirements: ["Linux (Ubuntu 20.04+ recommended)", "4GB+ RAM", "Network interface access", "libpcap installed"],
          steps: [
            { step: "Install Zeek", command: "sudo apt install zeek -y", expected: "Zeek installed" },
            { step: "Configure network interface", command: "sudo zeekctl deploy", expected: "Zeek deployed on interface" },
            { step: "View connection logs", command: "cat /opt/zeek/logs/current/conn.log | zeek-cut id.orig_h id.resp_h id.resp_p proto", expected: "Connection summary table" },
            { step: "Analyze DNS logs", command: "cat /opt/zeek/logs/current/dns.log | zeek-cut query answers", expected: "DNS queries and responses" }
          ],
          sampleCommands: [
            "zeek -r capture.pcap                    # Analyze pcap file",
            "cat conn.log | zeek-cut duration         # Extract durations",
            "cat http.log | zeek-cut host uri         # HTTP requests",
            "cat ssl.log | zeek-cut server_name       # TLS SNI values"
          ],
          exercises: [
            {
              title: "Lateral Movement Detection",
              description: "Analyze Zeek connection logs to identify internal-to-internal connections on unusual ports.",
              commands: ["cat conn.log | zeek-cut id.orig_h id.resp_h id.resp_p | awk '$3 > 1024 && $1 ~ /^10\\./' "],
              expectedOutcome: "List of internal connections on high ports that may indicate lateral movement."
            }
          ]
        }
      }
    ]
  },

  // ── Module 9: SIEM Fundamentals ──
  {
    moduleId: 9,
    moduleTitle: "SIEM Fundamentals",
    tools: [
      {
        toolName: "Wazuh SIEM",
        toolIcon: "Search",
        category: "SOC Monitoring",
        conceptSimulator: {
          title: "SIEM Alert Console",
          description: "Explore how SIEM platforms aggregate logs from multiple sources, apply correlation rules, and generate actionable alerts for SOC analysts.",
          visualElements: ["Alert queue with severity levels", "Correlation rule builder", "Log source health dashboard", "Investigation timeline"],
          analystWorkflow: "L1 analysts monitor the SIEM alert queue, triage incoming alerts, and escalate confirmed incidents to L2 for deeper investigation."
        },
        explanation: {
          purpose: "A SIEM (Security Information and Event Management) platform centralizes log collection, applies detection rules, and presents prioritized alerts to security analysts.",
          enterpriseUseCases: ["Real-time threat detection", "Log aggregation and correlation", "Compliance reporting", "Incident investigation support"],
          roleInSOC: "The SIEM is the primary tool SOC L1 analysts interact with. It aggregates logs from firewalls, endpoints, servers, and applications into a single searchable platform.",
          typicalWorkflow: "1. Monitor alert queue → 2. Triage new alerts → 3. Investigate context → 4. Classify (TP/FP) → 5. Escalate or close"
        },
        installation: {
          systemRequirements: ["Wazuh installed (see Module 7)", "Elasticsearch + Kibana configured (see Module 6)"],
          steps: [
            { step: "Verify Wazuh SIEM integration", command: "curl -s https://localhost:9200/_cat/indices | grep wazuh", expected: "Wazuh indices visible in Elasticsearch" },
            { step: "Open SIEM dashboard", command: "Open Wazuh Dashboard → Security Events", expected: "Alert queue displayed" },
            { step: "Create custom detection rule", command: "Edit /var/ossec/etc/rules/local_rules.xml", expected: "Custom rule added" },
            { step: "Test rule", command: "sudo /var/ossec/bin/wazuh-logtest", expected: "Rule triggers on test input" }
          ],
          sampleCommands: [
            "# Wazuh rule syntax:",
            "<rule id='100001' level='10'>",
            "  <if_sid>5716</if_sid>",
            "  <match>Failed password</match>",
            "  <description>Multiple SSH failures</description>",
            "</rule>"
          ],
          exercises: [
            {
              title: "Custom Alert Rule Creation",
              description: "Create a Wazuh rule that triggers on 5+ failed SSH login attempts within 2 minutes.",
              commands: ["# Edit local_rules.xml", "# Add frequency-based rule with timeframe='120'"],
              expectedOutcome: "Alert fires when brute-force SSH attempts are simulated against a monitored host."
            }
          ]
        }
      }
    ]
  },

  // ── Module 10: SOC Operations ──
  {
    moduleId: 10,
    moduleTitle: "SOC Operations & Shift Management",
    tools: [
      {
        toolName: "TheHive",
        toolIcon: "FileText",
        category: "SOC Monitoring",
        conceptSimulator: {
          title: "Case Management Platform",
          description: "Manage security incidents through structured case workflows — from initial alert to resolution and lessons learned.",
          visualElements: ["Case dashboard with status indicators", "Task assignment board", "Observable enrichment panel", "SLA countdown timers"],
          analystWorkflow: "SOC teams use case management platforms to track investigations, assign tasks, maintain chain of custody, and generate post-incident reports."
        },
        explanation: {
          purpose: "TheHive is an open-source Security Incident Response Platform for SOC teams to manage and investigate security incidents collaboratively.",
          enterpriseUseCases: ["Incident case management", "Team collaboration during investigations", "Evidence and observable tracking", "Post-incident reporting"],
          roleInSOC: "When an alert is confirmed as a true positive, it becomes a case in TheHive. Analysts document their investigation steps, track observables, and coordinate response actions.",
          typicalWorkflow: "1. Create case from alert → 2. Add observables (IPs, hashes) → 3. Assign tasks → 4. Enrich with Cortex analyzers → 5. Document findings → 6. Close case"
        },
        installation: {
          systemRequirements: ["Ubuntu 20.04+", "8GB+ RAM", "Java 11", "Elasticsearch 7.x", "Cassandra 4.x"],
          steps: [
            { step: "Install dependencies", command: "sudo apt install -y openjdk-11-jre-headless", expected: "Java installed" },
            { step: "Add TheHive repository", command: "# Follow TheHive documentation for apt repository setup", expected: "Repository configured" },
            { step: "Install TheHive", command: "sudo apt install thehive4 -y", expected: "TheHive installed" },
            { step: "Start service", command: "sudo systemctl enable --now thehive", expected: "TheHive running on port 9000" },
            { step: "Access web interface", command: "Open http://localhost:9000", expected: "TheHive login page" }
          ],
          sampleCommands: [
            "# TheHive API examples:",
            "curl -H 'Authorization: Bearer <api-key>' http://localhost:9000/api/case",
            "# Create case via API:",
            "curl -X POST -H 'Content-Type: application/json' -d '{\"title\":\"Phishing\",\"severity\":2}' http://localhost:9000/api/case"
          ],
          exercises: [
            {
              title: "Incident Case Lifecycle",
              description: "Create a case for a phishing alert, add observables, assign investigation tasks, and close with findings.",
              commands: ["# Use TheHive web UI to create case and manage workflow"],
              expectedOutcome: "Complete case lifecycle documented with investigation notes and resolution."
            }
          ]
        }
      }
    ]
  },

  // ── Modules 11-12: Alert Triage & EDR ──
  {
    moduleId: 11,
    moduleTitle: "Alert Triage (SOC L1)",
    tools: [
      {
        toolName: "Suricata",
        toolIcon: "AlertTriangle",
        category: "Network Defense",
        conceptSimulator: {
          title: "Intrusion Detection System",
          description: "Monitor network traffic in real-time using signature-based and anomaly-based detection to identify malicious activity.",
          visualElements: ["Alert severity distribution", "Signature match details", "Traffic flow visualization", "Rule performance metrics"],
          analystWorkflow: "IDS alerts are a primary input to the SOC alert queue. Analysts must triage IDS alerts, determine true vs false positives, and escalate confirmed threats."
        },
        explanation: {
          purpose: "Suricata is an open-source IDS/IPS engine capable of real-time intrusion detection, inline prevention, and network security monitoring.",
          enterpriseUseCases: ["Network intrusion detection", "Inline traffic prevention", "Protocol anomaly detection", "Compliance monitoring"],
          roleInSOC: "Suricata generates the network-based alerts that L1 analysts triage. Understanding IDS alert structure is critical for effective triage.",
          typicalWorkflow: "1. Deploy on network tap → 2. Load rule sets → 3. Monitor alerts → 4. Tune rules to reduce false positives → 5. Integrate with SIEM"
        },
        installation: {
          systemRequirements: ["Linux (Ubuntu 20.04+ recommended)", "4GB+ RAM", "Network interface access", "ET Open rules or Snort rules"],
          steps: [
            { step: "Install Suricata", command: "sudo apt install suricata -y", expected: "Suricata installed" },
            { step: "Update rules", command: "sudo suricata-update", expected: "Rules downloaded and installed" },
            { step: "Start Suricata", command: "sudo suricata -c /etc/suricata/suricata.yaml -i eth0", expected: "Suricata monitoring traffic" },
            { step: "View alerts", command: "sudo tail -f /var/log/suricata/fast.log", expected: "Real-time alert stream" },
            { step: "View JSON alerts", command: "sudo tail -f /var/log/suricata/eve.json | jq .", expected: "Structured JSON alert data" }
          ],
          sampleCommands: [
            "suricata -r capture.pcap -l /tmp/output  # Analyze pcap",
            "cat eve.json | jq 'select(.event_type==\"alert\")'",
            "suricata-update list-sources              # Available rule sets",
            "suricata-update enable-source et/open      # Enable ET rules"
          ],
          exercises: [
            {
              title: "Alert Triage Drill",
              description: "Analyze Suricata alerts from a sample pcap and classify each as true positive or false positive.",
              commands: ["suricata -r sample.pcap -l /tmp/results", "cat /tmp/results/eve.json | jq 'select(.event_type==\"alert\") | {src: .src_ip, dst: .dest_ip, sig: .alert.signature}'"],
              expectedOutcome: "Classified alert report with justification for each TP/FP determination."
            }
          ]
        }
      }
    ]
  },

  {
    moduleId: 12,
    moduleTitle: "Endpoint Security & EDR",
    tools: [
      {
        toolName: "Velociraptor",
        toolIcon: "Terminal",
        category: "Forensics & IR",
        conceptSimulator: {
          title: "Endpoint Investigation Console",
          description: "Query endpoints at scale to collect forensic artifacts, investigate processes, and hunt for threats across the enterprise.",
          visualElements: ["VQL query builder", "Artifact collection results", "Process timeline", "File system browser"],
          analystWorkflow: "EDR analysts use Velociraptor to remotely investigate endpoints — collecting process lists, network connections, and forensic artifacts without physically accessing the machine."
        },
        explanation: {
          purpose: "Velociraptor is an open-source endpoint visibility and digital forensics tool. It uses VQL (Velociraptor Query Language) to query endpoints and collect artifacts at scale.",
          enterpriseUseCases: ["Remote endpoint investigation", "Threat hunting across fleet", "Digital forensics artifact collection", "Incident response triage"],
          roleInSOC: "When an EDR alert fires, analysts use tools like Velociraptor to deep-dive into the endpoint — examining processes, network connections, registry, and file system activity.",
          typicalWorkflow: "1. Receive EDR alert → 2. Query endpoint via VQL → 3. Collect artifacts → 4. Analyze process tree → 5. Determine scope → 6. Contain if needed"
        },
        installation: {
          systemRequirements: ["Linux server for management console", "Windows/Linux/macOS agents", "4GB+ RAM for server", "SSL certificates"],
          steps: [
            { step: "Download Velociraptor", command: "wget https://github.com/Velocidex/velociraptor/releases/latest/download/velociraptor-linux-amd64", expected: "Binary downloaded" },
            { step: "Make executable", command: "chmod +x velociraptor-linux-amd64", expected: "Binary is executable" },
            { step: "Generate config", command: "./velociraptor-linux-amd64 config generate -i", expected: "Configuration files created" },
            { step: "Start server", command: "sudo ./velociraptor-linux-amd64 frontend -v", expected: "Server running on configured port" },
            { step: "Access GUI", command: "Open https://localhost:8889", expected: "Velociraptor dashboard" }
          ],
          sampleCommands: [
            "# VQL queries:",
            "SELECT * FROM info()                     # System info",
            "SELECT * FROM pslist()                   # Running processes",
            "SELECT * FROM netstat()                  # Network connections",
            "SELECT * FROM glob(globs='C:\\\\Users\\\\*\\\\Downloads\\\\*.exe')  # Find executables"
          ],
          exercises: [
            {
              title: "Endpoint Threat Hunt",
              description: "Use VQL to find all running processes with network connections to external IPs.",
              commands: ["SELECT Name, Pid, ConnectionStatus, RemoteAddress FROM netstat() WHERE RemoteAddress != '127.0.0.1'"],
              expectedOutcome: "List of processes with external network connections for suspicious activity analysis."
            }
          ]
        }
      }
    ]
  },

  // ── Module 13: Threat Intelligence & MITRE ──
  {
    moduleId: 13,
    moduleTitle: "Threat Intelligence & MITRE ATT&CK",
    tools: [
      {
        toolName: "OpenCTI",
        toolIcon: "Globe",
        category: "Threat Intelligence",
        conceptSimulator: {
          title: "Cyber Threat Intelligence Platform",
          description: "Aggregate, structure, and analyze threat intelligence data using STIX/TAXII standards and MITRE ATT&CK framework mapping.",
          visualElements: ["Threat actor profiles", "Campaign relationship graphs", "STIX object browser", "ATT&CK technique heatmap"],
          analystWorkflow: "Threat intel analysts use OpenCTI to maintain a structured knowledge base of threat actors, campaigns, and techniques that inform detection rule development."
        },
        explanation: {
          purpose: "OpenCTI is an open-source platform for managing cyber threat intelligence knowledge. It structures data using STIX 2.1 and visualizes relationships between threat entities.",
          enterpriseUseCases: ["Threat intelligence lifecycle management", "Adversary tracking", "Detection engineering support", "Strategic threat assessment"],
          roleInSOC: "OpenCTI provides the threat context that enriches SOC investigations. When an analyst encounters an IOC, they can trace it back to known threat actors and campaigns.",
          typicalWorkflow: "1. Ingest feeds → 2. Structure intelligence → 3. Map to ATT&CK → 4. Generate detection rules → 5. Share with community"
        },
        installation: {
          systemRequirements: ["Docker and Docker Compose", "8GB+ RAM", "50GB+ disk", "Linux recommended"],
          steps: [
            { step: "Clone OpenCTI Docker repo", command: "git clone https://github.com/OpenCTI-Platform/docker.git && cd docker", expected: "Repository cloned" },
            { step: "Configure environment", command: "cp .env.sample .env && nano .env", expected: "Environment variables configured" },
            { step: "Start OpenCTI", command: "docker-compose up -d", expected: "All containers running" },
            { step: "Access platform", command: "Open http://localhost:8080", expected: "OpenCTI login page" }
          ],
          sampleCommands: [
            "docker-compose ps                       # Check container status",
            "docker-compose logs -f opencti          # View logs",
            "# GraphQL API: http://localhost:8080/graphql",
            "# Import STIX bundle via API or UI"
          ],
          exercises: [
            {
              title: "APT Campaign Analysis",
              description: "Import a STIX bundle for a known APT group and map their techniques to the MITRE ATT&CK matrix.",
              commands: ["# Download STIX bundle from MITRE", "# Import via OpenCTI UI → Data → Import"],
              expectedOutcome: "Visual relationship graph showing threat actor, techniques, and targeted sectors."
            }
          ]
        }
      }
    ]
  },

  // ── Module 14: Incident Response ──
  {
    moduleId: 14,
    moduleTitle: "Incident Response",
    tools: [
      {
        toolName: "Volatility 3",
        toolIcon: "Cpu",
        category: "Forensics & IR",
        conceptSimulator: {
          title: "Memory Forensics Analyzer",
          description: "Analyze system memory dumps to uncover hidden processes, injected code, network connections, and rootkit artifacts.",
          visualElements: ["Process list from memory", "DLL injection indicators", "Hidden process detection", "Network connection extraction"],
          analystWorkflow: "During incident response, analysts capture and analyze memory to find evidence that disk-based forensics might miss — such as fileless malware or injected shellcode."
        },
        explanation: {
          purpose: "Volatility is the world's most widely used memory forensics framework. It extracts digital artifacts from RAM dumps including processes, network connections, and registry data.",
          enterpriseUseCases: ["Malware analysis", "Rootkit detection", "Incident investigation", "Evidence collection for legal proceedings"],
          roleInSOC: "Memory forensics is critical when investigating advanced threats. Volatility helps analysts find evidence of fileless attacks, process injection, and credential theft.",
          typicalWorkflow: "1. Capture memory dump → 2. Identify OS profile → 3. List processes → 4. Analyze suspicious processes → 5. Extract artifacts → 6. Document evidence"
        },
        installation: {
          systemRequirements: ["Python 3.7+", "pip package manager", "4GB+ RAM for analysis", "Memory dump file to analyze"],
          steps: [
            { step: "Install Volatility 3", command: "pip install volatility3", expected: "Volatility 3 installed" },
            { step: "Verify installation", command: "vol --help", expected: "Volatility help output" },
            { step: "List processes from dump", command: "vol -f memory.dmp windows.pslist", expected: "Process list from memory image" },
            { step: "Check for hidden processes", command: "vol -f memory.dmp windows.psscan", expected: "All processes including hidden/terminated" },
            { step: "Extract network connections", command: "vol -f memory.dmp windows.netstat", expected: "Network connections from memory" }
          ],
          sampleCommands: [
            "vol -f dump.raw windows.pslist           # Running processes",
            "vol -f dump.raw windows.pstree           # Process tree",
            "vol -f dump.raw windows.cmdline          # Command line args",
            "vol -f dump.raw windows.dlllist           # Loaded DLLs",
            "vol -f dump.raw windows.malfind          # Injected code detection"
          ],
          exercises: [
            {
              title: "Malware Process Investigation",
              description: "Analyze a memory dump to identify suspicious processes, check for code injection, and extract command-line arguments.",
              commands: ["vol -f memory.dmp windows.pstree", "vol -f memory.dmp windows.malfind", "vol -f memory.dmp windows.cmdline"],
              expectedOutcome: "Identified suspicious process with evidence of injection or unusual parent-child relationships."
            }
          ]
        }
      }
    ]
  },

  // ── Module 15: SOAR & Automation ──
  {
    moduleId: 15,
    moduleTitle: "SOAR & Automation",
    tools: [
      {
        toolName: "Shuffle SOAR",
        toolIcon: "Workflow",
        category: "SOC Monitoring",
        conceptSimulator: {
          title: "Security Orchestration Platform",
          description: "Build automated response workflows that connect security tools, enrich alerts, and execute containment actions without manual intervention.",
          visualElements: ["Workflow builder canvas", "App integration library", "Execution log timeline", "Trigger configuration panel"],
          analystWorkflow: "SOC teams use SOAR platforms to automate repetitive tasks — like enriching IPs, blocking domains, or creating tickets — freeing analysts for complex investigations."
        },
        explanation: {
          purpose: "Shuffle is an open-source SOAR platform that enables security teams to build automation workflows connecting security tools for faster incident response.",
          enterpriseUseCases: ["Automated alert enrichment", "Incident response playbooks", "Tool orchestration", "Metric collection and reporting"],
          roleInSOC: "SOAR reduces analyst fatigue by automating Level 1 triage tasks. Common playbooks include IP reputation checks, IOC blocking, and ticket creation.",
          typicalWorkflow: "1. Define trigger (alert/schedule) → 2. Build workflow → 3. Connect tool APIs → 4. Test execution → 5. Deploy and monitor"
        },
        installation: {
          systemRequirements: ["Docker and Docker Compose", "4GB+ RAM", "Linux recommended", "Internet access for app downloads"],
          steps: [
            { step: "Clone Shuffle", command: "git clone https://github.com/Shuffle/Shuffle.git && cd Shuffle", expected: "Repository cloned" },
            { step: "Start Shuffle", command: "docker-compose up -d", expected: "All Shuffle containers running" },
            { step: "Access interface", command: "Open http://localhost:3001", expected: "Shuffle setup page" },
            { step: "Create first workflow", command: "# Use GUI workflow builder", expected: "Workflow canvas ready" }
          ],
          sampleCommands: [
            "docker-compose ps                       # Check status",
            "docker-compose logs -f backend           # View backend logs",
            "# Shuffle API: http://localhost:3001/api/v1/workflows",
            "# Trigger workflow: POST /api/v1/workflows/<id>/execute"
          ],
          exercises: [
            {
              title: "Automated Phishing Response",
              description: "Build a SOAR workflow that takes a phishing email, extracts URLs, checks reputation, and creates an incident ticket.",
              commands: ["# Use Shuffle workflow builder", "# Connect VirusTotal app + TheHive app"],
              expectedOutcome: "Working automation that processes phishing reports end-to-end."
            }
          ]
        }
      }
    ]
  },

  // ── Module 16: Compliance & Governance ──
  {
    moduleId: 16,
    moduleTitle: "Compliance & Governance",
    tools: [
      {
        toolName: "OpenSCAP",
        toolIcon: "ShieldCheck",
        category: "SOC Monitoring",
        conceptSimulator: {
          title: "Compliance Assessment Engine",
          description: "Scan systems against security benchmarks (CIS, STIG) and generate compliance reports showing pass/fail status for each control.",
          visualElements: ["Benchmark selection panel", "Scan progress indicator", "Pass/fail results table", "Remediation guidance"],
          analystWorkflow: "GRC analysts use compliance scanners to verify that enterprise systems meet security baselines and regulatory requirements."
        },
        explanation: {
          purpose: "OpenSCAP is an open-source compliance checking tool that evaluates systems against security benchmarks using the SCAP (Security Content Automation Protocol) standard.",
          enterpriseUseCases: ["CIS benchmark compliance", "STIG hardening verification", "Regulatory audit preparation", "Continuous compliance monitoring"],
          roleInSOC: "Compliance data feeds into SOC risk assessments. Non-compliant systems represent higher risk and may require priority monitoring.",
          typicalWorkflow: "1. Select benchmark → 2. Run scan → 3. Review results → 4. Generate report → 5. Remediate failures → 6. Re-scan"
        },
        installation: {
          systemRequirements: ["Linux (RHEL/CentOS/Ubuntu)", "SCAP content packages", "Root access for system scanning"],
          steps: [
            { step: "Install OpenSCAP", command: "sudo apt install libopenscap8 -y", expected: "OpenSCAP installed" },
            { step: "Install SCAP content", command: "sudo apt install ssg-debian -y", expected: "Security guides installed" },
            { step: "List available profiles", command: "oscap info /usr/share/xml/scap/ssg/content/ssg-ubuntu2204-ds.xml", expected: "Available compliance profiles listed" },
            { step: "Run compliance scan", command: "sudo oscap xccdf eval --profile xccdf_org.ssgproject.content_profile_cis_level1_server --results results.xml --report report.html /usr/share/xml/scap/ssg/content/ssg-ubuntu2204-ds.xml", expected: "HTML compliance report generated" }
          ],
          sampleCommands: [
            "oscap info <content-file>                # List profiles",
            "oscap xccdf eval --profile <id> <file>   # Run assessment",
            "oscap xccdf generate report results.xml > report.html"
          ],
          exercises: [
            {
              title: "CIS Benchmark Assessment",
              description: "Scan a Linux system against CIS Level 1 benchmarks and document findings.",
              commands: ["sudo oscap xccdf eval --profile cis_level1_server --report cis_report.html <content-file>"],
              expectedOutcome: "HTML report showing compliance percentage with pass/fail details per control."
            }
          ]
        }
      }
    ]
  },

  // ── Module 17: Real-World Scenarios ──
  {
    moduleId: 17,
    moduleTitle: "Real-World Investigation Scenarios",
    tools: [
      {
        toolName: "Autopsy",
        toolIcon: "HardDrive",
        category: "Forensics & IR",
        conceptSimulator: {
          title: "Digital Forensics Workstation",
          description: "Investigate disk images to recover deleted files, analyze browser history, extract communications, and build forensic timelines.",
          visualElements: ["File system tree browser", "Timeline view", "Keyword search results", "Hash analysis panel"],
          analystWorkflow: "Digital forensics investigators use Autopsy to analyze disk images from compromised systems — recovering evidence of attacker activity, data theft, and system tampering."
        },
        explanation: {
          purpose: "Autopsy is an open-source digital forensics platform. It provides a GUI for The Sleuth Kit and other forensic tools to analyze disk images and file systems.",
          enterpriseUseCases: ["Disk image forensics", "Evidence recovery", "Timeline analysis", "Insider threat investigation"],
          roleInSOC: "When incidents require deep forensic analysis, Autopsy helps analysts examine disk images to find evidence of malware, data exfiltration, or policy violations.",
          typicalWorkflow: "1. Acquire disk image → 2. Create Autopsy case → 3. Run ingest modules → 4. Analyze results → 5. Generate report → 6. Preserve evidence chain"
        },
        installation: {
          systemRequirements: ["Windows 10+ or Linux", "8GB+ RAM", "Java Runtime Environment", "Sufficient disk space for images"],
          steps: [
            { step: "Download Autopsy", command: "# Download from https://www.autopsy.com/download/", expected: "Installer downloaded" },
            { step: "Install Autopsy (Linux)", command: "sudo apt install autopsy -y", expected: "Autopsy installed" },
            { step: "Launch Autopsy", command: "autopsy", expected: "Autopsy GUI opens" },
            { step: "Create new case", command: "# File → New Case → Add data source", expected: "Case created with disk image loaded" }
          ],
          sampleCommands: [
            "# Autopsy is primarily GUI-based",
            "# Command-line alternative using Sleuth Kit:",
            "fls -r disk.img                         # List files recursively",
            "icat disk.img <inode>                   # Extract file by inode",
            "mactime -b bodyfile.txt                 # Timeline generation"
          ],
          exercises: [
            {
              title: "Ransomware Investigation",
              description: "Analyze a disk image from a ransomware-affected system to determine initial infection vector and scope of encryption.",
              commands: ["# Load image in Autopsy", "# Run file type, keyword, and recent activity modules"],
              expectedOutcome: "Investigation report detailing infection timeline, encrypted file scope, and initial access method."
            }
          ]
        }
      }
    ]
  },

  // ── Module 18: SOC Readiness ──
  {
    moduleId: 18,
    moduleTitle: "SOC Readiness & Stress Testing",
    tools: [
      {
        toolName: "Atomic Red Team",
        toolIcon: "Zap",
        category: "Network Defense",
        conceptSimulator: {
          title: "Adversary Simulation Framework",
          description: "Execute controlled attack simulations mapped to MITRE ATT&CK techniques to validate that SOC detection capabilities are working correctly.",
          visualElements: ["ATT&CK technique selector", "Test execution console", "Detection coverage heatmap", "Gap analysis dashboard"],
          analystWorkflow: "Red/Purple team members execute atomic tests while SOC analysts verify that detection rules trigger correctly — identifying coverage gaps before real attackers exploit them."
        },
        explanation: {
          purpose: "Atomic Red Team is a library of small, portable attack simulations mapped to the MITRE ATT&CK framework. Each 'atomic test' validates a specific detection capability.",
          enterpriseUseCases: ["Detection rule validation", "SOC readiness assessment", "Purple team exercises", "Security control testing"],
          roleInSOC: "SOC teams use adversary simulation to continuously validate their detection coverage. Tests reveal blind spots in SIEM rules, EDR policies, and monitoring configurations.",
          typicalWorkflow: "1. Select ATT&CK techniques → 2. Execute atomic tests → 3. Monitor SOC alerts → 4. Document detection gaps → 5. Tune rules → 6. Re-test"
        },
        installation: {
          systemRequirements: ["PowerShell 5.0+ (Windows) or bash (Linux)", "Administrator/root access", "Invoke-AtomicRedTeam module"],
          steps: [
            { step: "Install Invoke-AtomicRedTeam (PowerShell)", command: "IEX (IWR 'https://raw.githubusercontent.com/redcanaryco/invoke-atomicredteam/master/install-atomicredteam.ps1' -UseBasicParsing); Install-AtomicRedTeam -getAtomics", expected: "Framework and atomics installed" },
            { step: "List available tests for a technique", command: "Invoke-AtomicTest T1059.001 -ShowDetailsBrief", expected: "Available tests for PowerShell execution" },
            { step: "Execute a test", command: "Invoke-AtomicTest T1059.001 -TestNumbers 1", expected: "Test executed — check SIEM for alert" },
            { step: "Cleanup after test", command: "Invoke-AtomicTest T1059.001 -TestNumbers 1 -Cleanup", expected: "Test artifacts cleaned up" }
          ],
          sampleCommands: [
            "Invoke-AtomicTest T1003.001             # Credential dumping",
            "Invoke-AtomicTest T1053.005             # Scheduled task",
            "Invoke-AtomicTest T1547.001             # Registry Run Keys",
            "Get-AtomicTechnique -TechniqueID T1059  # Technique details"
          ],
          exercises: [
            {
              title: "Detection Coverage Assessment",
              description: "Execute 5 atomic tests across different ATT&CK tactics and verify SOC SIEM generates alerts for each.",
              commands: ["Invoke-AtomicTest T1059.001", "Invoke-AtomicTest T1003.001", "Invoke-AtomicTest T1053.005"],
              expectedOutcome: "Detection coverage report showing which techniques triggered alerts and which represent gaps."
            }
          ]
        }
      }
    ]
  },

  // ── Module 19: Career Preparation ──
  {
    moduleId: 19,
    moduleTitle: "Career Preparation & Certification Readiness",
    tools: [
      {
        toolName: "CyberChef",
        toolIcon: "Code",
        category: "SOC Monitoring",
        conceptSimulator: {
          title: "Data Analysis Workbench",
          description: "Decode, transform, and analyze data artifacts encountered during security investigations — from Base64 encoded payloads to XOR-encrypted strings.",
          visualElements: ["Recipe builder with drag-drop operations", "Input/output panels", "Operation search", "Favorites bar"],
          analystWorkflow: "Analysts use CyberChef to quickly decode suspicious artifacts found during investigations — transforming encoded commands, extracting URLs from obfuscated scripts, and analyzing malware configurations."
        },
        explanation: {
          purpose: "CyberChef is GCHQ's open-source web tool for encoding, decoding, encryption, compression, data analysis, and other operations. It's the Swiss Army knife for SOC analysts.",
          enterpriseUseCases: ["Decoding obfuscated malware", "Analyzing encoded network traffic", "Converting between data formats", "Extracting IOCs from encoded payloads"],
          roleInSOC: "Every SOC analyst needs CyberChef in their toolkit. It rapidly decodes Base64 commands, extracts URLs from encoded strings, and transforms data during investigations.",
          typicalWorkflow: "1. Paste suspicious data → 2. Apply decode operations → 3. Chain multiple transforms → 4. Extract readable IOCs → 5. Document in investigation notes"
        },
        installation: {
          systemRequirements: ["Modern web browser (Chrome/Firefox)", "No installation required for web version", "Node.js for local deployment"],
          steps: [
            { step: "Use online version", command: "Open https://gchq.github.io/CyberChef/", expected: "CyberChef web interface loads" },
            { step: "Clone for local use", command: "git clone https://github.com/gchq/CyberChef.git && cd CyberChef", expected: "Repository cloned" },
            { step: "Install dependencies", command: "npm install", expected: "Dependencies installed" },
            { step: "Build and serve", command: "npx grunt prod && npx http-server build/prod", expected: "Local CyberChef running" }
          ],
          sampleCommands: [
            "# CyberChef is a GUI tool — common recipes:",
            "# Base64 Decode → URL Decode → Extract URLs",
            "# From Hex → Gunzip → Strings",
            "# XOR with key → Find/Replace → Extract IOCs"
          ],
          exercises: [
            {
              title: "Malware Payload Decoding",
              description: "Decode a multi-layer encoded PowerShell command used in a phishing attack to extract the C2 URL.",
              commands: ["# Paste encoded payload → Apply: Base64 Decode → URL Decode → Extract URLs"],
              expectedOutcome: "Extracted C2 domain/IP from the decoded payload, documented as an IOC."
            }
          ]
        }
      }
    ]
  }
];

// Helper to get tool labs for a specific module
export function getToolLabsForModule(moduleId: number): ModuleToolLabMapping | undefined {
  return moduleToolLabs.find(m => m.moduleId === moduleId);
}

// Get all tool names across all modules
export function getAllToolNames(): string[] {
  return moduleToolLabs.flatMap(m => m.tools.map(t => t.toolName));
}
