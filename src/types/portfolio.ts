import type { LucideIcon } from 'lucide-react';

export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: string[];
}

export interface Project {
  title: string;
  description: string;
  stack: string[];
  repositoryUrl?: string;
  demoUrl?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface ContactLink {
  label: string;
  href: string;
  value: string;
  icon: LucideIcon;
}
