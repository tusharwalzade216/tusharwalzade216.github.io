export interface SocialLink {
  label: string;
  url: string;
}

export interface Highlight {
  value: string;
  label: string;
}

export interface Profile {
  name: string;
  title: string;
  location: string;
  phone: string;
  email: string;
  summary: string;
  socials: SocialLink[];
  highlights: Highlight[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

export type ProjectCategory =
  | "React/Next.js"
  | "Enterprise"
  | "Automation"
  | "Mobile";

export interface ProjectItem {
  name: string;
  year: string;
  category: ProjectCategory;
  summary: string;
  stack: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  details: string;
}

export interface PortfolioData {
  profile: Profile;
  experience: ExperienceItem[];
  skills: Record<string, string[]>;
  projects: ProjectItem[];
  education: EducationItem[];
  awards: string[];
}
