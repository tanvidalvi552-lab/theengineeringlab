export interface CaseStudy {
  overview: string;
  problem: string;
  research: string;
  designProcess: string;
  development: string;
  challenges: string;
  whatILearned: string;
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  image: string;
  images: string[];
  features: string[];
  techStack: string[];
  github: string;
  live: string;
  challenges: string;
  color: string;
  accentColor: string;
  category: string;
  caseStudy: CaseStudy;
}

export interface Skill {
  name: string;
  description: string;
  category: 'frontend' | 'backend' | 'tools' | 'other';
  icon: string; // lucide icon name
  color: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export interface BeliefItem {
  title: string;
  subtitle: string;
  description: string;
  icon: string;
}
