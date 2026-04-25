export type AnimalType = 'cattle' | 'goats' | 'poultry';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  type?: 'inner-card' | 'steps';
  cards?: {
    title: string;
    items: string[];
    color: 'blue' | 'green' | 'amber';
  }[];
}

export interface ChatThread {
  id: string;
  title: string;
  animalType: AnimalType;
  lastUpdate: string;
  messages: ChatMessage[];
}

export interface Resource {
  id: number;
  title: string;
  category: string;
  description: string;
  readTime: string;
  language: 'English' | 'Swahili' | 'Both';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}
