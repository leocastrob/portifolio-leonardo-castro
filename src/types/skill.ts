export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export interface Principle {
  id: string;
  title: string;
  description: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  course: string;
  period: string;
  highlight?: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issuedAt: string;
  credentialUrl?: string;
}
