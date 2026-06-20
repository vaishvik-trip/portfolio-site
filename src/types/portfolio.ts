export interface ExperienceItem {
  company: string;
  duration: string;
  roles: string;
  highlights: string[];
}

export interface ProjectItem {
  name: string;
  summary: string;
  stack: string[];
  contributions: string[];
  outcomes: string[];
}

export interface PortfolioData {
  personal: {
    name: string;
    role: string;
    tagline: string;
    intro: string;
    experience: string;
    domain: string;
    location: string;
    email: string;
    phone: string;
    linkedin: string;
    github: string;
    resumeUrl: string;
  };
  about: {
    summary: string;
    education: string[];
    focusAreas: string[];
  };
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: Record<string, string[]>;
  achievements: string[];
}
