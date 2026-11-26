import { CoverLetterData, UserProfile } from '@/types';

export interface GenerateOptions {
  company: string;
  role: string;
  jobDescription: string;
  recipientName?: string;
  recipientTitle?: string;
  companyAddress?: string;
  tone?: 'professional' | 'impact' | 'enthusiastic' | 'concise';
  userProfile: UserProfile;
}

export function generateCoverLetterFromTemplate(options: GenerateOptions): CoverLetterData {
  const {
    company,
    role,
    jobDescription,
    recipientName = 'Hiring Team',
    recipientTitle = 'Engineering Recruitment Lead',
    companyAddress = `${company} Careers Department`,
    userProfile,
  } = options;

  const jdLower = (jobDescription || '').toLowerCase();

  // Extract or detect key themes from the JD
  const hasFrontend = jdLower.includes('react') || jdLower.includes('frontend') || jdLower.includes('ui') || jdLower.includes('css') || jdLower.includes('next');
  const hasBackend = jdLower.includes('backend') || jdLower.includes('api') || jdLower.includes('node') || jdLower.includes('python') || jdLower.includes('database') || jdLower.includes('sql') || jdLower.includes('microservices');
  const hasCloud = jdLower.includes('aws') || jdLower.includes('cloud') || jdLower.includes('docker') || jdLower.includes('kubernetes') || jdLower.includes('ci/cd');
  const hasAI = jdLower.includes('ai') || jdLower.includes('machine learning') || jdLower.includes('llm') || jdLower.includes('nlp');

  // Format today's date in clean US English
  const dateStr = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());

  // Intro paragraph matching the template's clear and approachable tone
  const intro = `I am writing to express my strong interest in the ${role} position at ${company}. Having followed ${company}'s ongoing innovation and technical impact, I was excited to see this opening on your career portal. With my hands-on background in full-stack engineering, scalable system architecture, and modern web technologies, I am eager to contribute directly to your team's mission.`;

  // Body Paragraph 1: Professional fitness and role alignment
  let body1 = `Throughout my engineering journey, I have focused on writing clean, resilient, and production-ready code that solves real business problems. As ${company} continues to expand its digital products and core infrastructure, my hands-on experience aligns closely with the technical scope outlined in your job requirements. I thrive in collaborative environments where performance, code quality, and fast iteration are prioritized.`;

  if (hasBackend && hasFrontend) {
    body1 = `As someone with end-to-end full stack experience, I bridge the gap between robust server-side architecture and intuitive, responsive user interfaces. The challenges detailed in the ${role} opening at ${company} align directly with what I do best: transforming complex system requirements into modular, maintainable, and high-performance software.`;
  } else if (hasBackend) {
    body1 = `My core focus centers on scalable backend architecture, efficient database querying, and resilient distributed services. Reviewing the expectations for the ${role} opening at ${company}, I am confident that my experience with high-concurrency systems, RESTful API design, and asynchronous data processing will enable me to make an immediate impact on your backend systems.`;
  } else if (hasFrontend) {
    body1 = `My primary expertise lies in crafting high-performance, accessible, and responsive user experiences with modern frameworks like Next.js and React. The opportunity to contribute to ${company}'s frontend ecosystem as ${role} is an exciting match for my dedication to component architecture, performance optimization, and delighting users.`;
  }

  // Generate 3 targeted bullet points based on JD keywords and user profile
  const bulletPoints: string[] = [];

  if (hasAI) {
    bulletPoints.push(
      `Architected and integrated LLM workflows and retrieval-augmented services, reducing manual processing time by over 40% while preserving strict accuracy standards.`
    );
  } else {
    bulletPoints.push(
      `Engineered high-throughput web applications and REST/GraphQL APIs, reducing average page load and response latency by 35%+ across key user flows.`
    );
  }

  if (hasCloud || hasBackend) {
    bulletPoints.push(
      `Implemented automated CI/CD pipelines, containerized deployments with Docker, and optimized SQL queries to maintain 99.9% uptime and reliable delivery cycles.`
    );
  } else {
    bulletPoints.push(
      `Spearheaded modular component design systems in TypeScript and Tailwind, standardizing design consistency and cutting UI delivery cycles by 30%.`
    );
  }

  bulletPoints.push(
    `Collaborated actively in cross-functional agile teams to translate product roadmaps into production-grade features ahead of release deadlines.`
  );

  // Body Paragraph 2: Culture & excitement to be part of the company
  const body2 = `Beyond technical execution, what draws me most to ${company} is your commitment to engineering excellence and building meaningful products. I am passionate about taking ownership of critical features, contributing to team discussions, and constantly refining development practices to raise the team's collective bar.`;

  // Closing Paragraph: Clear, approachable, and prompt contact details
  const closing = `I would welcome the opportunity to discuss how my technical skills and enthusiasm can benefit the ${company} team. You can reach me at ${userProfile.phone} or via email at ${userProfile.email}. Thank you for your time and consideration, and I look forward to the possibility of speaking with you soon.`;

  return {
    id: `cl-${Date.now()}`,
    company,
    role,
    recipientName,
    recipientTitle,
    companyAddress,
    date: dateStr,
    salutation: `Dear ${recipientName}:`,
    introParagraph: intro,
    bodyParagraph1: body1,
    bulletPoints,
    bodyParagraph2: body2,
    closingParagraph: closing,
    signoff: 'With best regards,',
    fullName: userProfile.fullName,
    titleSuffix: userProfile.titleSuffix,
    senderAddress: userProfile.address,
    senderPhone: userProfile.phone,
    senderEmail: userProfile.email,
    senderWebsite: userProfile.website || userProfile.linkedin,
    accentColor: userProfile.defaultAccentColor || '#2b4c7e',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}
