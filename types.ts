export interface Feature {
  text: string;
  included: boolean;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  iconType: 'bot' | 'brain' | 'lightning' | 'wand';
  features: Feature[];
}

export interface Article {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  imageUrl: string;
}

export interface SolutionBenefit {
  title: string;
  description: string;
  iconName: string;
}

export interface ContactFormData {
  name: string;
  company: string;
  email: string;
  botType: string;
  message: string;
}