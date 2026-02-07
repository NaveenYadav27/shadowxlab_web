// ================================================================
// SHADOWXLAB - Multi-Course Architecture
// Course type definitions and enrollment utilities
// ================================================================

export type CourseCode = 'soc' | 'ccna' | 'cissp' | 'ceh' | 'itsm';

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
    name: 'CISSP Security Management',
    shortName: 'CISSP',
    description: 'Information security management and governance for experienced professionals. Cover all 8 CISSP domains with enterprise case studies.',
    tagline: 'Security Leadership & Governance',
    icon: 'Building2',
    color: 'amber',
    isActive: false,
    moduleCount: 8,
    labCount: 24,
    estimatedHours: 80,
    prerequisites: ['soc', 'ccna'],
    certificationAlignment: ['ISC2 CISSP']
  },
  ceh: {
    code: 'ceh',
    name: 'Ethical Hacking Fundamentals',
    shortName: 'CEH',
    description: 'Understand attacker methodologies from a defensive perspective. Learn penetration testing concepts in safe, controlled environments.',
    tagline: 'Think Like an Attacker, Defend Like a Pro',
    icon: 'Bug',
    color: 'red',
    isActive: false,
    moduleCount: 12,
    labCount: 48,
    estimatedHours: 90,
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
    }
  };
  return colorMap[code];
};
