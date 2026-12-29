export const PERSONAL = {
  name: 'Maha Moorthi',
  shortName: 'MM',
  role: 'Aspiring AI Engineer',
  typingRoles: [
    'AI Engineer',
    'Generative AI Enthusiast',
    'LLM Developer',
    'Agentic AI Explorer',
  ],
  bio: 'I am an Artificial Intelligence and Data Science undergraduate passionate about building intelligent applications that solve real-world problems. My interests include Generative AI, Large Language Models, Agentic AI, RAG and Machine Learning.',
  email: 'mahamoorthi246@gmail.com',
  githubUsername: 'mahamoorthi246',
  socials: {
    github: 'https://github.com/mahamoorthi246',
    linkedin: 'https://www.linkedin.com/in/maha-moorthi/',
    leetcode: 'https://leetcode.com/u/MahaMoorthi2007/',
  },
} as const;

const EMAIL_SUBJECT = 'Portfolio Contact – Maha Moorthi';
const EMAIL_BODY =
  'Hi Maha Moorthi,\n\nI came across your AI Engineer portfolio and would like to connect regarding:\n\nBest regards,';
export const GMAIL_COMPOSE_HREF = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  PERSONAL.email
)}&su=${encodeURIComponent(EMAIL_SUBJECT)}&body=${encodeURIComponent(
  EMAIL_BODY
)}`;

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Interests', href: '#interests' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
] as const;

export interface InterestItem {
  title: string;
  description: string;
  icon: 'sparkles' | 'brain' | 'bot' | 'database' | 'cpu' | 'network' | 'messageSquare';
}

export const AREAS_OF_INTEREST: InterestItem[] = [
  {
    title: 'Generative AI',
    description: 'Building intelligent content, reasoning, and automation workflows powered by foundation models.',
    icon: 'sparkles',
  },
  {
    title: 'Large Language Models (LLMs)',
    description: 'Exploring prompt engineering, model orchestration, context management, and reliable LLM applications.',
    icon: 'brain',
  },
  {
    title: 'Agentic AI',
    description: 'Designing autonomous multi-step AI assistants that plan, use tools, and interact with real data sources.',
    icon: 'bot',
  },
  {
    title: 'Retrieval-Augmented Generation (RAG)',
    description: 'Combining semantic vector search, hybrid keyword retrieval (BM25), and grounded generation.',
    icon: 'database',
  },
  {
    title: 'Machine Learning',
    description: 'Developing data-driven predictive and classification pipelines using classical and modern algorithms.',
    icon: 'cpu',
  },
  {
    title: 'Deep Learning',
    description: 'Understanding neural architectures for representation learning, audio analysis, and sequence modeling.',
    icon: 'network',
  },
  {
    title: 'Natural Language Processing',
    description: 'Processing unstructured text, extracting structured knowledge, and building semantic search systems.',
    icon: 'messageSquare',
  },
];

export interface SkillCategory {
  category: string;
  icon: 'code' | 'brain' | 'sparkles' | 'server' | 'database' | 'wrench';
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Programming',
    icon: 'code',
    items: ['Python', 'Java', 'SQL'],
  },
  {
    category: 'AI / ML',
    icon: 'brain',
    items: ['Machine Learning', 'Deep Learning', 'NLP'],
  },
  {
    category: 'Generative AI',
    icon: 'sparkles',
    items: ['LLMs', 'RAG', 'Agentic AI'],
  },
  {
    category: 'Backend',
    icon: 'server',
    items: ['FastAPI', 'REST APIs'],
  },
  {
    category: 'Database',
    icon: 'database',
    items: ['PostgreSQL', 'pgvector'],
  },
  {
    category: 'Tools',
    icon: 'wrench',
    items: ['Git', 'GitHub', 'Docker'],
  },
];

export interface FeaturedProject {
  id: string;
  repoName: string;
  title: string;
  subtitle: string;
  description: string;
  githubUrl: string;
  tech: string[];
  highlights: string[];
  experimentalNote?: string;
  accent: 'blue' | 'purple';
  category: string;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'machinalq',
    repoName: 'MachinalQ',
    title: 'MACHINALQ',
    subtitle: 'Agentic AI Manufacturing Operations Assistant',
    description:
      'An Agentic AI manufacturing assistant that helps technicians troubleshoot machine failures and retrieve maintenance knowledge using OEM manuals, hybrid retrieval and operational database information.',
    githubUrl: 'https://github.com/mahamoorthi246/MachinalQ',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'RAG', 'BM25', 'Agentic AI'],
    highlights: [
      'Assists technicians with troubleshooting machine failures using grounded maintenance knowledge.',
      'Combines OEM manual knowledge with hybrid retrieval (vector search via pgvector + BM25).',
      'Integrates operational database information to support context-aware responses.',
    ],
    accent: 'blue',
    category: 'Agentic AI & RAG',
  },
  {
    id: 'sheguard',
    repoName: 'SheGuard',
    title: 'SHEGUARD AI',
    subtitle: 'Intelligent Personal Safety System',
    description:
      'An intelligent personal safety system combining audio intelligence, location awareness and motion-based information to support risk assessment and emergency response workflows.',
    githubUrl: 'https://github.com/mahamoorthi246/SheGuard',
    tech: ['Python', 'Machine Learning', 'Audio Processing', 'YAMNet', 'Librosa', 'Scikit-learn'],
    highlights: [
      'Integrates audio intelligence, location awareness, and motion-based signals.',
      'Designed to support risk assessment and emergency response workflows.',
      'Uses YAMNet embeddings, Librosa audio features, and Scikit-learn models.',
    ],
    experimentalNote:
      'Audio classification and live-versus-playback detection are experimental and under evaluation.',
    accent: 'purple',
    category: 'Audio AI & ML',
  },
];

export const EDUCATION = {
  degree: 'B.Tech Artificial Intelligence and Data Science',
  institution: 'Karpagam College of Engineering',
  cgpa: '8.61',
  cgpaScale: '10.0',
  focus: [
    'Artificial Intelligence',
    'Data Science',
    'Generative AI & LLMs',
    'Machine Learning Systems',
  ],
} as const;

export interface AchievementItem {
  title: string;
  result: string;
  tier: 'winner' | 'finalist';
  description: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'Dev Fusion Hackathon',
    result: 'Winner',
    tier: 'winner',
    description: 'Secured first place by designing and presenting an impactful AI-driven solution.',
  },
  {
    title: 'SRM Reimagination',
    result: 'Finalist',
    tier: 'finalist',
    description: 'Selected among the top finalist teams for innovative problem-solving and execution.',
  },
  {
    title: 'Urban Mobility',
    result: 'Finalist',
    tier: 'finalist',
    description: 'Recognized as a finalist for developing technology addressing urban mobility challenges.',
  },
];
