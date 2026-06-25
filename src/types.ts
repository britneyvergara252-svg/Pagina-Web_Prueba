export interface Destination {
  id: string;
  name: string;
  image: string;
  description: string;
  price: number;
  rating: number;
  country: string;
  coordinates: { x: number; y: number }; // Percentage coordinate for interactive map
}

export interface Service {
  title: string;
  icon: string;
  description: string;
}

export interface Package {
  title: string;
  duration: string;
  price: string;
  includes: string[];
}

export interface Testimonial {
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export interface BlogPost {
  title: string;
  date: string;
  category: string;
  readTime: string;
  excerpt: string;
  image: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ChatMessage {
  role: "user" | "model";
  content: string;
}
