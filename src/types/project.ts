export interface ProjectLinks {
  repo?: string;
  live?: string;
  note?: string;
  extra?: Array<{ label: string; href: string }>;
}

export type ProjectContext = 'professional' | 'personal';

export interface FeaturedProject {
  id: string;
  kind: string;
  title: string;
  context: ProjectContext;
  status?: string;
  tagline: string;
  challenge: string;
  architecture: string[];
  role: string;
  result?: string;
  stack: string[];
  links: ProjectLinks;
}

export interface EarlyProject {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  links: ProjectLinks;
}
