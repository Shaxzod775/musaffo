import { LucideIcon } from 'lucide-react';

export interface TeamMember {
  name: string;
  role: string;
  skills: string;
  image: string;
  linkedin?: string;
  github?: string;
}

export interface RoadmapItem {
  stage: 'Idea' | 'Prototype' | 'MVP' | 'Launched';
  title: string;
  description: string;
  date: string;
  active: boolean;
}

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
}

export interface MarketItem {
  id: number;
  name: string;
  price: string;
  contribution: string;
  image: string;
}

export interface Initiative {
  id: number;
  title: string;
  votes: number;
  goal: number;
  category: string;
}