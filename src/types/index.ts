export interface Project {
  id: string;
  title: string;
  short_description: string;
  description: string;
  category: string;
  image_url: string;
  project_url?: string;
  github_url?: string;
  slug: string;
  featured: boolean;
  published: boolean;
  display_order: number;
  technologies: string[];
  features?: string[];
  build_process?: string;
  client_name?: string;
  duration?: string;
  role?: string;
  problem?: string;
  solution?: string;
  additional_images?: string[];
  created_at: string;
  updated_at?: string;
}

export interface Service {
  id: string;
  title: string;
  short_description: string;
  description: string;
  features: string[];
  target_audience: string;
  icon_name: string;
  display_order: number;
  published: boolean;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
  display_order: number;
  published: boolean;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
  project_type: string;
  budget?: string;
  details: string;
  status: 'unread' | 'read' | 'replied';
  created_at: string;
}

export interface SiteSettings {
  site_name: string;
  tagline: string;
  hero_title: string;
  hero_subtitle: string;
  availability_badge: string;
  whatsapp_number: string;
  email: string;
  github_url: string;
  linkedin_url: string;
  stats_projects: string;
  stats_sectors: string;
  stats_delivery: string;
  stats_support: string;
  footer_bio: string;
}
