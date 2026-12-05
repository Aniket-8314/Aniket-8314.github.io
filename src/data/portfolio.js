export const PROFILE = {
  name: 'Aniket Kumar',
  shortName: 'Aniket',
  role: 'AI/ML Engineer & Full-Stack Developer',
  tagline:
    'Building intelligent LLM/RAG systems, high-throughput FastAPI backends, and clean React interfaces.',
  badge: "IIT Patna '28 · Open to Software & AI/ML Roles",
  location: 'Patna, India',
  email: 'aniketkumar8314@gmail.com',
  avatar: './images/profile.jpg',
  links: {
    github: 'https://github.com/Aniket-8314',
    linkedin: 'https://www.linkedin.com/in/aniket-kumar',
    leetcode: 'https://leetcode.com/u/Aniket-247/',
    codeforces: 'https://codeforces.com/profile/Aniket8314',
  },
  handles: {
    leetcode: 'Aniket-247',
    codeforces: 'Aniket8314',
  },
  stats: [
    { label: 'DSA Problems', value: '500+' },
    { label: 'LeetCode Peak', value: '1800+' },
    { label: 'Codeforces Peak', value: '1200+' },
    { label: 'IIT Patna CPI', value: '8.02' },
  ],
};

// Add new projects to this array anytime — cards and category filters update automatically.
export const PROJECTS = [
  {
    id: 'careerpilot-ai',
    title: 'CareerPilot AI',
    subtitle: 'Autonomous AI Career Agent',
    category: 'AI / ML',
    featured: true,
    summary:
      'End-to-end AI career agent supporting LLM-based structured resume parsing (PDF/DOCX/text), semantic job retrieval via pgvector cosine similarity, and personalized application prep.',
    highlights: [
      'Designed a 5-factor weighted job ranking engine (skill-gap 35%, semantic 30%, experience 15%, location 10%, education 10%), improving Recall@5 (0.733 → 0.822) and NDCG@5 (0.811 → 0.840).',
      'Implemented a multi-turn tool-calling conversational agent with persistent PostgreSQL memory and JWT authentication.',
      'Containerized with Docker Compose and verified with automated pytest suites.',
    ],
    tech: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'pgvector',
      'Sentence Transformers',
      'React',
      'Tailwind CSS',
      'Docker',
    ],
    githubUrl: 'https://github.com/Aniket-8314/CareerPilot-Ai',
    demoUrl: '',
  },
  {
    id: 'civiclens',
    title: 'CivicLens',
    subtitle: 'Full-Stack Civic Management Platform',
    category: 'Full-Stack',
    featured: true,
    summary:
      'Full-stack civic infrastructure platform enabling citizens to report geo-tagged public issues and authorities to manage resolutions through role-based dashboards.',
    highlights: [
      'Engineered secure REST APIs with FastAPI, JWT authentication, SQLAlchemy, and PostgreSQL for issue tracking, user management, and analytics.',
      'Integrated React Leaflet, OpenStreetMap, and Supabase Storage for interactive map visualization.',
      'Deployed across Vercel and Render with a cloud-hosted PostgreSQL backend.',
    ],
    tech: [
      'React',
      'FastAPI',
      'PostgreSQL',
      'Supabase',
      'JWT',
      'SQLAlchemy',
      'Leaflet',
    ],
    githubUrl: 'https://github.com/Aniket-8314/CivicLens',
    demoUrl: 'https://civiclens-mu-three.vercel.app',
  },
  {
    id: 'cloudshield',
    title: 'CloudShield',
    subtitle: 'Zero-Trust Secure Access Gateway',
    category: 'Backend',
    featured: true,
    summary:
      'Zero Trust-inspired secure access gateway implementing JWT authentication and fine-grained role/resource/action policy authorization for protected internal services.',
    highlights: [
      'Implemented Redis-backed rate limiting and PostgreSQL audit logging with admin-only access to security audit records.',
      'Built an HTTPX reverse proxy for authorized requests and containerized the multi-service architecture with Docker Compose.',
      'Added automated pytest coverage for authentication and authorization flows.',
    ],
    tech: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'Redis',
      'Docker',
      'JWT',
      'SQLAlchemy',
      'HTTPX',
    ],
    githubUrl: 'https://github.com/Aniket-8314/CloudShield',
    demoUrl: '',
  },
];

export const SKILL_GROUPS = [
  {
    title: 'AI & Machine Learning',
    items: [
      'PyTorch',
      'Scikit-learn',
      'NLP',
      'Sentence Transformers',
      'LLMs (Tool Calling)',
      'Embeddings',
      'RAG',
    ],
  },
  {
    title: 'Backend & Databases',
    items: [
      'FastAPI',
      'Flask',
      'PostgreSQL',
      'pgvector',
      'SQLAlchemy',
      'Redis',
      'JWT',
      'REST APIs',
    ],
  },
  {
    title: 'Languages',
    items: ['C++', 'Python', 'SQL', 'JavaScript'],
  },
  {
    title: 'Frontend',
    items: ['React', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  {
    title: 'Core CS',
    items: [
      'Data Structures & Algorithms',
      'OOP',
      'DBMS',
      'Computer Networks',
    ],
  },
  {
    title: 'Tools & Testing',
    items: ['Git', 'Docker', 'Postman', 'pytest', 'VS Code'],
  },
];

export const EDUCATION = {
  institution: 'Indian Institute of Technology Patna',
  degree: 'Bachelor of Technology in Mechanical Engineering',
  period: '2024 – 2028',
  location: 'Patna, India',
  cpi: '8.02 / 10',
};

export const ACHIEVEMENTS = [
  {
    title: 'Amazon ML Summer School 2026',
    detail:
      'Selected for Amazon’s competitive machine learning program covering core and applied ML.',
  },
  {
    title: '500+ DSA Problems Solved',
    detail:
      'Consistent problem solving across LeetCode and Codeforces using C++.',
  },
  {
    title: 'Competitive Programming Ratings',
    detail: 'Peak rating of 1800+ on LeetCode and 1200+ on Codeforces.',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Complete Data Science, Machine Learning, Deep Learning & NLP Bootcamp',
    issuer: 'Krish Naik',
    url: '',
  },
];
