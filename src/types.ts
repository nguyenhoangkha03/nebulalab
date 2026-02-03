export interface Project {
  id: string;
  title: string;
  description: string;
  category: 'Web' | 'Mobile' | 'UI/UX' | 'Backend' | 'Full-Stack';
  imageUrl: string;
  techStack: string[];
  features: string[];
  challenge: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
  bio: string;
  skills: string[];
  socials: {
    facebook?: string;
    linkedin?: string;
    github?: string;
  };
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface NavItem {
  label: string;
  path: string;
}
