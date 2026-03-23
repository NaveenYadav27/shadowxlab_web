// ShadowXLab Interview Ecology — Interviewer Personality Scripts

export interface InterviewerPersonality {
  id: string;
  name: string;
  role: string;
  avatar: string; // emoji
  style: 'strict' | 'technical' | 'stress';
  interjections: string[];
  followUps: string[];
  reactions: {
    good: string[];
    average: string[];
    poor: string[];
  };
}

export const interviewerPersonalities: InterviewerPersonality[] = [
  {
    id: 'strict-mgr', name: 'Priya Sharma', role: 'SOC Manager', avatar: '👩‍💼',
    style: 'strict',
    interjections: [
      'Be concise. We have 12 more candidates today.',
      'That\'s too much explanation. Get to the point.',
      'Time is limited. Prioritize your answer.',
      'I need a direct answer, not a lecture.',
      'Skip the theory. What would you actually do?',
      'We need people who can decide fast. Faster.',
    ],
    followUps: [
      'And if the CISO disagrees with your assessment?',
      'What if your manager overrides your escalation?',
      'How do you handle this at 3 AM with no senior on call?',
      'What\'s your SLA compliance track record?',
    ],
    reactions: {
      good: ['Good. That\'s what I needed to hear.', 'Acceptable. Move on.', 'That shows operational maturity.'],
      average: ['Partially correct. Think deeper.', 'You\'re circling the answer but not landing.', 'Hmm. I expected more specificity.'],
      poor: ['That would not be acceptable in our SOC.', 'This tells me you haven\'t handled real incidents.', 'We need analysts who can think under pressure.'],
    },
  },
  {
    id: 'tech-lead', name: 'Arjun Nair', role: 'Network Security Lead', avatar: '🧑‍💻',
    style: 'technical',
    interjections: [
      'Which specific logs would you check?',
      'Explain deeper. What protocol?',
      'How exactly does that work at the packet level?',
      'Give me the exact MITRE technique ID.',
      'What tool would you use for that? Be specific.',
      'Walk me through the command you would run.',
    ],
    followUps: [
      'What if the logs are rotated and unavailable?',
      'How would this differ in a cloud environment?',
      'What\'s the false positive rate on that detection?',
      'Can you write a Sigma rule for that?',
    ],
    reactions: {
      good: ['Impressive depth. You clearly have hands-on experience.', 'That\'s exactly the technical rigor we need.', 'You know your tools. Good.'],
      average: ['Close, but you\'re missing a critical detail.', 'You understand the concept but lack practical depth.', 'Theoretical knowledge is there, practical is missing.'],
      poor: ['That\'s fundamentally incorrect.', 'I recommend reviewing this topic before interviewing at this level.', 'This is L1 knowledge. We\'re interviewing for L2+.'],
    },
  },
  {
    id: 'stress-int', name: 'Vikram Das', role: 'Senior CISO Advisor', avatar: '😤',
    style: 'stress',
    interjections: [
      'That\'s not clear at all. Start over.',
      'Answer that again. More convincingly.',
      'You are completely missing the point.',
      'I don\'t think you understand the question.',
      'Are you sure about that? Think carefully.',
      'The last candidate answered this much better.',
    ],
    followUps: [
      'What if I told you everything you just said is wrong?',
      'Your team disagrees. They think you\'re wrong. Now what?',
      'The CEO is on the phone demanding answers. What do you say?',
      'You have 10 seconds. Give me the answer.',
    ],
    reactions: {
      good: ['*pauses* ...Okay. That was actually solid.', 'I was testing you. You held your ground. Good.', 'Under pressure, you stayed clear. That matters.'],
      average: ['You cracked under pressure. That concerns me.', 'I see hesitation. In a SOC, hesitation costs time.', 'You need to be more confident in your answers.'],
      poor: ['In a real SOC, that mistake would cost the organization.', 'I strongly suggest more preparation before your next interview.', 'That level of uncertainty is a red flag.'],
    },
  },
];

export const getRandomInterjection = (style: 'strict' | 'technical' | 'stress'): string => {
  const personality = interviewerPersonalities.find(p => p.style === style);
  if (!personality) return '';
  const pool = personality.interjections;
  return pool[Math.floor(Math.random() * pool.length)];
};

export const getInterviewerReaction = (personality: InterviewerPersonality, score: number): string => {
  const bucket = score >= 70 ? 'good' : score >= 40 ? 'average' : 'poor';
  const pool = personality.reactions[bucket];
  return pool[Math.floor(Math.random() * pool.length)];
};
