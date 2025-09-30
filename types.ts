
export enum Screen {
  Home = 'Home',
  Diet = 'Diet & Safety',
  Prep = 'Preparation',
  Business = 'Business',
  Store = 'Store',
  About = 'About',
}

export interface Article {
  id: number;
  title: string;
  category: string;
  summary: string;
  imageUrl: string;
  content: string[]; // Array of paragraphs
}

export interface Book {
  id: number;
  title: string;
  author: string;
  price: string;
  description: string;
  coverUrl: string;
  purchaseUrl: string;
}

export interface ChatMessage {
    role: 'user' | 'model';
    text: string;
}
