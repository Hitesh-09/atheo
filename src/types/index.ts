export type ApplicationStatus = 'applied' | 'screening' | 'interview' | 'offer' | 'rejected';
export type JobType = 'Full-time' | 'Internship' | 'Contract' | 'Part-time';
export type WorkMode = 'Remote' | 'Hybrid' | 'On-site';

export interface Application {
  id: string;
  company: string;
  role: string;
  jobUrl: string;
  applicationUrl?: string;
  status: ApplicationStatus;
  location: string;
  jobType: JobType;
  workMode: WorkMode;
  appliedDate: string; // ISO date string
  salary?: string;
  fitScore?: number; // 0 to 100
  jobDescription?: string;
  notes?: string;
  coverLetterId?: string;
  resumeVersion?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CoverLetterData {
  id: string;
  applicationId?: string;
  company: string;
  role: string;
  recipientName: string;
  recipientTitle: string;
  companyAddress: string;
  date: string;
  salutation: string;
  introParagraph: string;
  bodyParagraph1: string;
  bulletPoints: string[];
  bodyParagraph2: string;
  closingParagraph: string;
  signoff: string;
  fullName: string;
  titleSuffix?: string;
  senderAddress: string;
  senderPhone: string;
  senderEmail: string;
  senderWebsite: string;
  accentColor?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile {
  fullName: string;
  titleSuffix: string;
  email: string;
  phone: string;
  address: string;
  website: string;
  linkedin: string;
  github: string;
  skills: string[];
  experienceSummary: string;
  keyAchievements: string[];
  defaultAccentColor: string;
}
