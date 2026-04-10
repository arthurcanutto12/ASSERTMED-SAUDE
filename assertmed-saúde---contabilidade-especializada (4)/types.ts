import { LucideIcon } from 'lucide-react';

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Step {
  stepNumber: string;
  title: string;
  description: string;
  image: string;
}

export interface LifeEvent {
  title: string;
  description: string;
  icon: LucideIcon;
  colorClass: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  location: string;
  avatar: string;
}

export interface NavItem {
  label: string;
  href: string;
}