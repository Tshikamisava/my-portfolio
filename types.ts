
export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  challenges?: string[];
  solutions?: string[];
  tags: string[];
  link?: string;
  image: string;
  featured?: boolean;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  description: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  year: string;
  details?: string;
}
