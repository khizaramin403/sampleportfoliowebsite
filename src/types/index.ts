export interface Profile {
  name: string;
  role: string;
  focus: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  summary: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  location?: string;
  points: string[];
}

export type ProjectType = "featured" | "live";

export interface Project {
  title: string;
  url?: string;
  stack: string[];
  description: string[];
  image?: string;
  type: ProjectType;
}