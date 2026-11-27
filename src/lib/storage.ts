import { Application, CoverLetterData, UserProfile } from '@/types';

export interface ResumeItem {
  id: string;
  name: string;
  targetRole: string;
  filename: string;
  lastUpdated: string;
  fileDataUrl?: string;
  isDefault?: boolean;
}

export const DEFAULT_RESUMES: ResumeItem[] = [];

export const DEFAULT_USER_PROFILE: UserProfile = {
  fullName: '',
  titleSuffix: 'Software Engineer',
  email: '',
  phone: '',
  address: '',
  website: '',
  linkedin: '',
  github: '',
  skills: [],
  experienceSummary: '',
  keyAchievements: [],
  defaultAccentColor: '#2b4c7e',
};

export const INITIAL_APPLICATIONS: Application[] = [];

const STORAGE_KEYS = {
  APPLICATIONS: 'atheo_applications_v2',
  COVER_LETTERS: 'atheo_cover_letters_v2',
  USER_PROFILE: 'atheo_user_profile_v2',
  RESUMES: 'atheo_resumes_v3',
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
