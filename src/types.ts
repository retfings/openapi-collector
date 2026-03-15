export interface API {
  id: string;
  name: string;
  description: string;
  url: string;
  category: string;
  subCategory?: string;
  auth: AuthType;
  https: boolean;
  cors: CorsType;
  country: string;
  tags: string[];
  pricing: PricingType;
  link?: string;
  docs?: string;
  createdAt: string;
  updatedAt: string;
}

export type AuthType = 'none' | 'apiKey' | 'OAuth' | 'OAuth2' | 'Basic' | 'JWT' | 'mixed';
export type CorsType = 'yes' | 'no' | 'unknown';
export type PricingType = 'free' | 'freemium' | 'paid' | 'trial';

export interface Category {
  name: string;
  subCategories: string[];
}

export interface SearchOptions {
  query?: string;
  category?: string;
  country?: string;
  auth?: AuthType;
  pricing?: PricingType;
  tags?: string[];
}
