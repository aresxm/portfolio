export interface ProfileData {
  fullName: string;
  wordmark: string;
  cohortBadge: string;
  identity: string;
  university: string;
  major: string;
  classLabel: string;
  cohortYear: string;
  leadershipTitle: string;
  tagline: string;
  statusIndicator: string;
  heroGreeting: string;
  heroHeadline: string;
  heroDescription: string;
  avatarUrl: string | null; // e.g., '/images/profile.jpg'
  aboutParagraphs: string[];
  dimensions: {
    title: string;
    description: string;
    footerLabel: string;
    icon: 'wrench' | 'book' | 'users';
    tone: 'cyan' | 'emerald';
  }[];
  snapshot: {
    label: string;
    title: string;
    detail: string;
    tone: 'cyan' | 'emerald';
  }[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  fullName: string;
  category: string;
  status: string;
  statusTone: 'cyan' | 'emerald';
  summary: string;
  technologies: string[];
  demoUrl?: string;
  videoUrl?: string;
  githubUrl?: string;
  imageUrl?: string; // e.g., '/images/projects/amanah.jpg'
  schematicType: 'amanah' | 'wastewise' | 'robot' | 'compost';
  details: {
    problemStatement: string;
    overview: string;
    contribution: string;
    process: string;
    challenges: string;
    imageNote: string;
  };
}

export type LabCategory =
  | 'All'
  | 'IoT & Embedded Systems'
  | 'Robotics'
  | 'Software Development'
  | 'AI & Machine Learning'
  | 'Creative Technology';

export interface ExperimentItem {
  id: string;
  title: string;
  category: Exclude<LabCategory, 'All'>;
  status: string;
  summary: string;
  note: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  type: string;
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  icon: 'cpu' | 'bot' | 'code' | 'globe' | 'sparkles' | 'layers' | 'users';
  items: {
    name: string;
    status: 'confirmed' | 'exploring' | 'placeholder';
  }[];
}

export interface ContactChannel {
  id: 'email' | 'github' | 'linkedin' | 'instagram';
  label: string;
  value: string;
  href?: string; // Set your real mailto: or https:// URL when ready
  isPlaceholder: boolean;
  actionLabel: string;
}
