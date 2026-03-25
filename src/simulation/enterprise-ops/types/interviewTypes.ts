// SHADOWXLAB — EOPS Interview Types

export type ExperienceLevel = 'fresher' | 'beginner' | 'associate' | 'junior' | 'mid_level' | 'senior' | 'advanced';

export interface ExperienceLevelConfig {
  id: ExperienceLevel;
  label: string;
  shortLabel: string;
  description: string;
  difficultyRange: [number, number]; // min-max difficulty
  timeMultiplier: number; // 1.0 = normal, >1 = more time
  questionDepth: 'surface' | 'operational' | 'strategic';
  expectedKnowledge: string[];
  color: string;
}

export const EXPERIENCE_LEVELS: ExperienceLevelConfig[] = [
  {
    id: 'fresher',
    label: 'Fresher',
    shortLabel: 'FR',
    description: 'New graduate, no SOC/enterprise experience. Focus on fundamentals and terminology.',
    difficultyRange: [1, 3],
    timeMultiplier: 1.5,
    questionDepth: 'surface',
    expectedKnowledge: ['basic terminology', 'process awareness', 'tool recognition'],
    color: 'text-emerald-400',
  },
  {
    id: 'beginner',
    label: 'Beginner',
    shortLabel: 'BG',
    description: '0-6 months exposure. Understands basic workflows and can identify common patterns.',
    difficultyRange: [2, 4],
    timeMultiplier: 1.4,
    questionDepth: 'surface',
    expectedKnowledge: ['ticket lifecycle', 'basic triage', 'SLA awareness', 'tool navigation'],
    color: 'text-teal-400',
  },
  {
    id: 'associate',
    label: 'Associate',
    shortLabel: 'AS',
    description: '6-12 months. Can handle routine incidents and understands escalation paths.',
    difficultyRange: [3, 5],
    timeMultiplier: 1.3,
    questionDepth: 'operational',
    expectedKnowledge: ['incident triage', 'change process', 'risk basics', 'compliance awareness'],
    color: 'text-cyan-400',
  },
  {
    id: 'junior',
    label: 'Junior',
    shortLabel: 'JR',
    description: '1-2 years. Handles P2/P3 independently, participates in P1 bridges.',
    difficultyRange: [4, 6],
    timeMultiplier: 1.2,
    questionDepth: 'operational',
    expectedKnowledge: ['MTTR analysis', 'vulnerability assessment', 'audit evidence', 'cross-team coordination'],
    color: 'text-blue-400',
  },
  {
    id: 'mid_level',
    label: 'Mid-Level',
    shortLabel: 'ML',
    description: '2-4 years. Leads incident response, mentors juniors, drives process improvements.',
    difficultyRange: [5, 8],
    timeMultiplier: 1.0,
    questionDepth: 'operational',
    expectedKnowledge: ['P1 leadership', 'risk treatment', 'CAB review', 'vendor assessment', 'metrics analysis'],
    color: 'text-indigo-400',
  },
  {
    id: 'senior',
    label: 'Senior',
    shortLabel: 'SR',
    description: '4-7 years. Owns processes, drives strategy, interfaces with executive leadership.',
    difficultyRange: [7, 9],
    timeMultiplier: 0.9,
    questionDepth: 'strategic',
    expectedKnowledge: ['risk governance', 'board reporting', 'program management', 'regulatory strategy', 'architecture review'],
    color: 'text-purple-400',
  },
  {
    id: 'advanced',
    label: 'Advanced',
    shortLabel: 'AD',
    description: '7+ years / CISO-track. Executive-level thinking, business impact focus, strategic decisions.',
    difficultyRange: [8, 10],
    timeMultiplier: 0.8,
    questionDepth: 'strategic',
    expectedKnowledge: ['executive communication', 'business continuity', 'regulatory negotiation', 'M&A security', 'board governance'],
    color: 'text-rose-400',
  },
];

export const getExperienceConfig = (level: ExperienceLevel): ExperienceLevelConfig =>
  EXPERIENCE_LEVELS.find(l => l.id === level) || EXPERIENCE_LEVELS[0];
