import { Application, CoverLetterData, UserProfile } from '@/types';

export interface ResumeItem {
  id: string;
  name: string;
  targetRole: string;
  filename: string;
  lastUpdated: string;
  isDefault?: boolean;
}

export const DEFAULT_RESUMES: ResumeItem[] = [
  {
    id: 'res-1',
    name: 'Full Stack Engineer Resume',
    targetRole: 'Full Stack / Next.js / TypeScript',
    filename: 'Hitesh_Kumar_FullStack_Resume.pdf',
    lastUpdated: 'Nov 20, 2026',
    isDefault: true,
  },
  {
    id: 'res-2',
    name: 'Backend & Cloud Systems Resume',
    targetRole: 'Backend / Python / Node / Microservices',
    filename: 'Hitesh_Kumar_Backend_Resume.pdf',
    lastUpdated: 'Nov 15, 2026',
  },
  {
    id: 'res-3',
    name: 'General Software Engineering CV',
    targetRole: 'Software Engineer / SDE / Off-Campus',
    filename: 'Hitesh_Kumar_Software_Engineer_CV.pdf',
    lastUpdated: 'Nov 10, 2026',
  },
];

export const DEFAULT_USER_PROFILE: UserProfile = {
  fullName: 'Hitesh Kumar',
  titleSuffix: 'Software Engineer',
  email: 'hitesh.dev@example.com',
  phone: '+91 98765 43210',
  address: 'Bangalore, India',
  website: 'hitesh.dev',
  linkedin: 'linkedin.com/in/hitesh-dev',
  github: 'github.com/Hitesh-09',
  skills: [
    'React',
    'Next.js',
    'TypeScript',
    'Node.js',
    'Python',
    'FastAPI',
    'PostgreSQL',
    'Docker',
    'Tailwind CSS',
    'System Design',
    'REST APIs',
  ],
  experienceSummary:
    'Full Stack Engineer with strong experience in building scalable web applications, microservices, and AI-enabled platforms. Proficient in Next.js, TypeScript, cloud deployments, and designing resilient database architectures.',
  keyAchievements: [
    'Engineered high-throughput REST & GraphQL microservices reducing API latency by 38% under high load.',
    'Spearheaded frontend migration to Next.js 15 and TypeScript, boosting Core Web Vitals and SEO score by 45%.',
    'Implemented automated CI/CD pipelines and unit/integration testing suites achieving 88% test coverage.',
  ],
  defaultAccentColor: '#2b4c7e',
};

export const INITIAL_APPLICATIONS: Application[] = [
  {
    id: 'app-1',
    company: 'Stripe',
    role: 'Software Engineer, Intern',
    jobUrl: 'https://stripe.com/jobs/search?q=intern',
    applicationUrl: 'https://boards.greenhouse.io/stripe/jobs/5123984',
    status: 'applied',
    location: 'Remote / Bengaluru',
    jobType: 'Internship',
    workMode: 'Hybrid',
    appliedDate: '2026-11-24',
    salary: '₹1,20,000 / mo',
    fitScore: 94,
    jobDescription:
      'Looking for a passionate Software Engineer Intern to build foundational infrastructure, developer tools, and payments APIs.',
    notes: 'Referral requested through LinkedIn senior engineer.',
    createdAt: '2026-11-24T10:00:00Z',
    updatedAt: '2026-11-24T10:00:00Z',
  },
  {
    id: 'app-2',
    company: 'DoorDash',
    role: 'Backend Engineer',
    jobUrl: 'https://careers.doordash.com/positions',
    applicationUrl: 'https://careers.doordash.com/jobs/6541290',
    status: 'interview',
    location: 'Bengaluru, India',
    jobType: 'Full-time',
    workMode: 'Hybrid',
    appliedDate: '2026-11-15',
    salary: '₹28,00,000 - ₹34,00,000',
    fitScore: 91,
    jobDescription:
      'Backend Engineer for the Logistics Optimization team. Experience in distributed systems, Go/Java/Python, and real-time dispatch systems.',
    notes: 'Technical round 1 completed on Nov 22. Round 2 System Design scheduled.',
    createdAt: '2026-11-15T09:30:00Z',
    updatedAt: '2026-11-22T14:20:00Z',
  },
  {
    id: 'app-3',
    company: 'Capgemini',
    role: 'Software Engineer',
    jobUrl: 'https://www.capgemini.com/careers/job-search/',
    applicationUrl: 'https://careers.capgemini.com/jobs/req99281',
    status: 'screening',
    location: 'Hyderabad, India',
    jobType: 'Full-time',
    workMode: 'On-site',
    appliedDate: '2026-11-20',
    salary: '₹8,50,000 - ₹11,00,000',
    fitScore: 85,
    jobDescription:
      'Core development in enterprise Java and React applications. Understanding of database query optimization and cloud services.',
    notes: 'Online assessment link received, deadline 3 days.',
    createdAt: '2026-11-20T11:15:00Z',
    updatedAt: '2026-11-21T08:00:00Z',
  },
  {
    id: 'app-4',
    company: 'Barclays',
    role: 'Full Stack Developer',
    jobUrl: 'https://barclays.wd3.myworkdayjobs.com/en-US/BarclaysCareers',
    applicationUrl: 'https://barclays.wd3.myworkdayjobs.com/job/984124',
    status: 'rejected',
    location: 'Pune, India',
    jobType: 'Full-time',
    workMode: 'Hybrid',
    appliedDate: '2026-11-05',
    salary: '₹14,00,000 - ₹18,00,000',
    fitScore: 78,
    jobDescription:
      'Full Stack Developer building trading compliance and portfolio monitoring dashboards in React, TypeScript, and Spring Boot.',
    notes: 'Position closed internally.',
    createdAt: '2026-11-05T12:00:00Z',
    updatedAt: '2026-11-11T16:45:00Z',
  },
  {
    id: 'app-5',
    company: 'State Street',
    role: 'Technology Early Career Entry Program',
    jobUrl: 'https://careers.statestreet.com',
    applicationUrl: 'https://careers.statestreet.com/job/1098273',
    status: 'rejected',
    location: 'Bengaluru, India',
    jobType: 'Full-time',
    workMode: 'Hybrid',
    appliedDate: '2026-11-08',
    salary: '₹10,00,000 - ₹12,50,000',
    fitScore: 82,
    jobDescription:
      'Graduate rotational technology program covering cloud data engineering, full stack web apps, and information security.',
    notes: 'Applied via career fair link.',
    createdAt: '2026-11-08T15:20:00Z',
    updatedAt: '2026-11-16T18:00:00Z',
  },
  {
    id: 'app-6',
    company: 'Fractal Analytics',
    role: 'Imagineer (AI Engineer)',
    jobUrl: 'https://fractal.ai/careers/',
    applicationUrl: 'https://fractal.ai/careers/openings/job-7712',
    status: 'interview',
    location: 'Bengaluru / Mumbai',
    jobType: 'Full-time',
    workMode: 'Hybrid',
    appliedDate: '2026-11-12',
    salary: '₹18,00,000 - ₹22,00,000',
    fitScore: 93,
    jobDescription:
      'Developing production LLM workflows, RAG agents, and data visualization pipelines for Fortune 500 clients.',
    notes: 'Passed behavioral and machine learning take-home. Waiting for final partner discussion.',
    createdAt: '2026-11-12T10:10:00Z',
    updatedAt: '2026-11-22T09:15:00Z',
  },
  {
    id: 'app-7',
    company: 'Atlassian',
    role: 'Associate Software Engineer',
    jobUrl: 'https://www.atlassian.com/company/careers',
    applicationUrl: 'https://www.atlassian.com/company/careers/job/84721',
    status: 'offer',
    location: 'Remote (India)',
    jobType: 'Full-time',
    workMode: 'Remote',
    appliedDate: '2026-10-28',
    salary: '₹22,00,000 + ESOPs',
    fitScore: 96,
    jobDescription:
      'Jira Cloud Core team. Building high-performance collaboration components in React, Node, and AWS serverless stack.',
    notes: 'Offer letter received! Reviewing compensation components.',
    createdAt: '2026-10-28T09:00:00Z',
    updatedAt: '2026-11-25T17:00:00Z',
  },
];

const STORAGE_KEYS = {
  APPLICATIONS: 'atheo_applications_v1',
  COVER_LETTERS: 'atheo_cover_letters_v1',
  USER_PROFILE: 'atheo_user_profile_v1',
  RESUMES: 'atheo_resumes_v1',
};

export const getStoredApplications = (): Application[] => {
  if (typeof window === 'undefined') return INITIAL_APPLICATIONS;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.APPLICATIONS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(INITIAL_APPLICATIONS));
      return INITIAL_APPLICATIONS;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed to read applications from localStorage', err);
    return INITIAL_APPLICATIONS;
  }
};

export const saveStoredApplications = (apps: Application[]): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(apps));
  } catch (err) {
    console.error('Failed to save applications to localStorage', err);
  }
};

export const getStoredCoverLetters = (): CoverLetterData[] => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.COVER_LETTERS);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error('Failed to read cover letters from localStorage', err);
    return [];
  }
};

export const saveStoredCoverLetters = (letters: CoverLetterData[]): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEYS.COVER_LETTERS, JSON.stringify(letters));
  } catch (err) {
    console.error('Failed to save cover letters to localStorage', err);
  }
};

export const getStoredUserProfile = (): UserProfile => {
  if (typeof window === 'undefined') return DEFAULT_USER_PROFILE;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(DEFAULT_USER_PROFILE));
      return DEFAULT_USER_PROFILE;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed to read user profile from localStorage', err);
    return DEFAULT_USER_PROFILE;
  }
};

export const saveStoredUserProfile = (profile: UserProfile): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
  } catch (err) {
    console.error('Failed to save user profile to localStorage', err);
  }
};

export const getStoredResumes = (): ResumeItem[] => {
  if (typeof window === 'undefined') return DEFAULT_RESUMES;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.RESUMES);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.RESUMES, JSON.stringify(DEFAULT_RESUMES));
      return DEFAULT_RESUMES;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed to read resumes from localStorage', err);
    return DEFAULT_RESUMES;
  }
};

export const saveStoredResumes = (resumes: ResumeItem[]): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEYS.RESUMES, JSON.stringify(resumes));
  } catch (err) {
    console.error('Failed to save resumes to localStorage', err);
  }
};
