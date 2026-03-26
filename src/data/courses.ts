// ================================================================
// SHADOWXLAB - Multi-Course Architecture
// Course type definitions and enrollment utilities
// ================================================================

export type CourseCode = 'soc' | 'ccna' | 'cissp' | 'ceh' | 'itsm' | 'linux' | 'cyberops' | 'blockchain' | 'enterprise_ops';

export interface Course {
  code: CourseCode;
  name: string;
  shortName: string;
  description: string;
  tagline: string;
  icon: string;
  color: string;
  isActive: boolean;
  moduleCount: number;
  labCount: number;
  estimatedHours: number;
  prerequisites: string[];
  certificationAlignment: string[];
}

export const courses: Record<CourseCode, Course> = {
  soc: {
    code: 'soc',
    name: 'SOC Analyst Training',
    shortName: 'SOC L1',
    description: 'Complete Security Operations Center analyst training program - from zero to L1 SOC ready. Learn threat detection, alert triage, incident response, and enterprise security operations.',
    tagline: 'From Zero to SOC L1 Analyst',
    icon: 'Shield',
    color: 'primary',
    isActive: true,
    moduleCount: 19,
    labCount: 95,
    estimatedHours: 120,
    prerequisites: [],
    certificationAlignment: ['CompTIA Security+', 'CompTIA CySA+', 'Splunk Certified User']
  },
  ccna: {
    code: 'ccna',
    name: 'CCNA Enterprise Networking',
    shortName: 'CCNA',
    description: 'Enterprise-grade network engineering program with SOC integration. Master routing, switching, network security, and troubleshooting in operational environments.',
    tagline: 'Operational Networking for Security Professionals',
    icon: 'Network',
    color: 'cyan',
    isActive: true,
    moduleCount: 15,
    labCount: 60,
    estimatedHours: 100,
    prerequisites: [],
    certificationAlignment: ['Cisco CCNA 200-301', 'CompTIA Network+']
  },
  cissp: {
    code: 'cissp',
    name: 'Microsoft Security Certification',
    shortName: 'MS Security',
    description: 'Enterprise Microsoft Security training covering Entra ID, Defender suite, Sentinel SIEM/SOAR, Purview DLP, and Zero Trust architecture. Complete 5W1H framework with SOC, GRC, and ITIL alignment.',
    tagline: 'Microsoft Security from Identity to SOC',
    icon: 'ShieldCheck',
    color: 'amber',
    isActive: true,
    moduleCount: 20,
    labCount: 96,
    estimatedHours: 130,
    prerequisites: [],
    certificationAlignment: ['SC-900', 'SC-200', 'SC-300', 'SC-400', 'AZ-500']
  },
  ceh: {
    code: 'ceh',
    name: 'Ethical Hacking Fundamentals',
    shortName: 'CEH',
    description: 'Understand attacker methodologies from a defensive perspective. Learn penetration testing concepts in safe, controlled environments.',
    tagline: 'Think Like an Attacker, Defend Like a Pro',
    icon: 'Bug',
    color: 'red',
    isActive: true,
    moduleCount: 12,
    labCount: 48,
    estimatedHours: 75,
    prerequisites: ['soc'],
    certificationAlignment: ['EC-Council CEH', 'CompTIA PenTest+']
  },
  itsm: {
    code: 'itsm',
    name: 'IT Service Management',
    shortName: 'ITSM',
    description: 'Enterprise IT Service Management covering ITIL framework, incident management, change management, problem management, and service desk operations with SOC integration.',
    tagline: 'Operational Excellence in IT Services',
    icon: 'Headset',
    color: 'violet',
    isActive: true,
    moduleCount: 10,
    labCount: 40,
    estimatedHours: 60,
    prerequisites: [],
    certificationAlignment: ['ITIL 4 Foundation', 'HDI Support Center Analyst']
  },
  linux: {
    code: 'linux',
    name: 'Linux Security for SOC Analysts',
    shortName: 'Linux Security',
    description: 'Security-first Linux training designed for SOC analysts. Master filesystem forensics, privilege escalation detection, log analysis, system hardening, and incident response on Linux servers.',
    tagline: 'Defend Linux Systems Like a SOC Analyst',
    icon: 'Terminal',
    color: 'emerald',
    isActive: true,
    moduleCount: 10,
    labCount: 50,
    estimatedHours: 65,
    prerequisites: [],
    certificationAlignment: ['CompTIA Linux+', 'LPIC-1', 'CompTIA CySA+']
  },
  blockchain: {
    code: 'blockchain',
    name: 'Blockchain + Cybersecurity',
    shortName: 'Blockchain Security',
    description: 'Deep hybrid course covering blockchain foundations, smart contract security, DeFi exploit analysis, crypto forensics, and Web3 SOC operations with enterprise integration.',
    tagline: 'Blockchain Security from Consensus to SOC',
    icon: 'Link',
    color: 'amber',
    isActive: true,
    moduleCount: 18,
    labCount: 72,
    estimatedHours: 110,
    prerequisites: ['soc'],
    certificationAlignment: ['CBSP', 'Chainalysis Certified', 'OSCP Web3']
  },
  cyberops: {
    code: 'cyberops',
    name: 'CyberOPS Command Center',
    shortName: 'CyberOPS',
    description: 'Enterprise SOC Command Center simulation with 5W1H operational framework, structured reasoning, and real-time alert pipeline management.',
    tagline: 'Enterprise SOC Operations Command',
    icon: 'Crosshair',
    color: 'orange',
    isActive: true,
    moduleCount: 10,
    labCount: 40,
    estimatedHours: 49,
    prerequisites: ['soc'],
    certificationAlignment: ['CompTIA CySA+', 'GIAC GSOM']
  },
  enterprise_ops: {
    code: 'enterprise_ops',
    name: 'Enterprise Operations',
    shortName: 'Enterprise OPS',
    description: 'Full-stack enterprise simulation covering ITSM, GRC, VAPT, SOC Operations, and organizational security. Hands-on with ServiceNow-style workflows, risk registers, audit management, and cross-department incident coordination.',
    tagline: 'Enterprise Security Operations Mastery',
    icon: 'Building2',
    color: 'indigo',
    isActive: true,
    moduleCount: 20,
    labCount: 80,
    estimatedHours: 112,
    prerequisites: ['soc'],
    certificationAlignment: ['ITIL 4', 'ISO 27001 Lead Auditor', 'CISM', 'CRISC']
  }
};

export const getActiveCourses = (): Course[] => 
  Object.values(courses).filter(c => c.isActive);

export const getCourseByCode = (code: CourseCode): Course | undefined =>
  courses[code];

// Course color utilities for Tailwind
export const getCourseColorClasses = (code: CourseCode) => {
  const colorMap: Record<CourseCode, { bg: string; text: string; border: string; glow: string }> = {
    soc: {
      bg: 'bg-primary/10',
      text: 'text-primary',
      border: 'border-primary/30',
      glow: 'glow-primary'
    },
    ccna: {
      bg: 'bg-cyan-500/10',
      text: 'text-cyan-400',
      border: 'border-cyan-500/30',
      glow: 'shadow-cyan-500/20'
    },
    cissp: {
      bg: 'bg-amber-500/10',
      text: 'text-amber-400',
      border: 'border-amber-500/30',
      glow: 'shadow-amber-500/20'
    },
    ceh: {
      bg: 'bg-red-500/10',
      text: 'text-red-400',
      border: 'border-red-500/30',
      glow: 'shadow-red-500/20'
    },
    itsm: {
      bg: 'bg-violet-500/10',
      text: 'text-violet-400',
      border: 'border-violet-500/30',
      glow: 'shadow-violet-500/20'
    },
    linux: {
      bg: 'bg-emerald-500/10',
      text: 'text-emerald-400',
      border: 'border-emerald-500/30',
      glow: 'shadow-emerald-500/20'
    },
    cyberops: {
      bg: 'bg-orange-500/10',
      text: 'text-orange-400',
      border: 'border-orange-500/30',
      glow: 'shadow-orange-500/20'
    },
    blockchain: {
      bg: 'bg-amber-500/10',
      text: 'text-amber-300',
      border: 'border-amber-500/30',
      glow: 'shadow-amber-500/20'
    },
    enterprise_ops: {
      bg: 'bg-indigo-500/10',
      text: 'text-indigo-400',
      border: 'border-indigo-500/30',
      glow: 'shadow-indigo-500/20'
    }
  };
  return colorMap[code];
};
