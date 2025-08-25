export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  type: 'vente' | 'location';
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  images: string[];
  features: string[];
  isPromoted: boolean;
}

export type Language = 'fr' | 'pt' | 'en';
