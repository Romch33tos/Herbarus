export type Theme = 'light' | 'dark';

export type TeaCategory = 'all' | 'black' | 'green' | 'herbal' | 'fruit';

export interface TeaFilterOption {
  id: TeaCategory;
  label: string;
}

export interface BrewingInfo {
  temperature: string;
  time: string;
  volume: string;
}

export interface TeaItem {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<TeaCategory, 'all'>;
  categoryLabel: string;
  description: string;
  ingredients: string[];
  notes: string[];
  brewing: BrewingInfo;
  pairings: string[];
  accentColor: string;
  badge?: string;
}

export interface PredictionItem {
  id: number;
  text: string;
  recommendedTeaId: string;
}

export interface StoreItem {
  id: string;
  name: string;
  description: string;
  url: string;
  tag: string;
}

export interface BrandFeature {
  number: string;
  title: string;
  description: string;
}
