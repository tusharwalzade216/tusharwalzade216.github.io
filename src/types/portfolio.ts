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
  email: string;
  phone: string;
  socials: SocialLink[];
  summary: string;
  highlights: Highlight[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  bullets: string[];
  tags: string[];
}

export interface ProjectItem {
  title: string;
  year: string;
  category: "Enterprise" | "Data Visualization" | "Multi-Tenant";
  stack: string[];
  description: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  details: string;
}

export interface AwardItem {
  title: string;
  organization: string;
  date: string;
}

export interface PortfolioData {
  profile: Profile;
  skills: SkillGroup[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  awards: AwardItem[];
}
