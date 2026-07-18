export interface Skill {
  name: string;
  category: 'Language' | 'Framework' | 'Tool / Version Control';
  icon: string; // lucide icon name
  proficiency: number; // percentage
  color: string; // Tailwind glow color class or hex
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  period: string;
  details: string[];
  skillsUsed: string[];
  type: 'Club leadership' | 'Technical' | 'Volunteer';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  tech: string[];
  category: 'Web Development' | 'AI/ML' | 'Software Engineering';
  githubUrl: string;
  liveUrl?: string;
  stats?: string; // e.g. "50+ Active Users" or "MSU Hackathon Winner"
}

export interface Achievement {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  description: string;
  badge: string;
}

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}
