// Data type definitions for OpenConsole Astro application
// These types define the structure of all data models used throughout the app

export interface CloudProvider {
  id: string;
  name: string;
  logo: string;
  description: string;
  gradient: string;
  features: string[];
  status: 'active' | 'coming-soon' | 'beta';
  href?: string;
  customSvg?: string;
  iconName?: string;
  color?: string;
}

export interface Integration {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'CI/CD' | 'Monitoring' | 'Database' | 'Analytics' | 'Communication' | 'Storage' | 'Security' | 'Development' | 'cloud-provider' | 'devops' | 'database' | 'monitoring';
  gradient: string;
  features: string[];
  status: 'active' | 'coming-soon' | 'beta' | 'Connected' | 'Available';
  pricing?: 'free' | 'paid' | 'freemium';
  href?: string;
  customSvg?: string;
  iconName?: string;
  color?: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
  gradient: string;
  benefits: string[];
  details?: string;
  href?: string;
}

export interface PricingPlan {
  name: string;
  price: number;
  period: 'month' | 'year';
  popular: boolean;
  description: string;
  features: string[];
  limitations: string[];
  buttonText: string;
  buttonVariant: 'default' | 'outline' | 'secondary';
  customFeatures?: string[];
  href?: string;
}

export interface Stat {
  value: string;
  label: string;
  color: string;
  description: string;
  trend?: 'up' | 'down' | 'stable';
  change?: string;
}

export interface PerformanceMetric {
  value: string;
  label: string;
  color: string;
  target?: string;
  threshold?: 'good' | 'warning' | 'critical';
}

// Navigation and UI types
export interface NavigationItem {
  name: string;
  href: string;
  icon?: string;
  external?: boolean;
  badge?: string;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: string;
  color?: string;
}

// SEO and meta types
export interface SEOData {
  title: string;
  description: string;
  keywords: string[];
  ogImage?: string;
  twitterCard?: 'summary' | 'summary_large_image';
  canonical?: string;
}

// Animation and theme types
export interface AnimationConfig {
  duration: number;
  delay?: number;
  easing?: string;
  repeat?: boolean;
}

export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  neutral: string;
  base: string;
}

// Form and interaction types
export interface NewsletterFormData {
  email: string;
  name?: string;
  interests?: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  message: string;
  subject?: string;
}

// API response types
export interface ApiResponse<T = any> {
  data: T;
  message: string;
  success: boolean;
  errors?: string[];
}

// Utility types for common patterns
export type StatusVariant = 'active' | 'coming-soon' | 'beta' | 'deprecated';
export type ColorVariant = 'blue' | 'green' | 'purple' | 'yellow' | 'red' | 'orange' | 'pink' | 'indigo' | 'cyan';
export type SizeVariant = 'sm' | 'md' | 'lg' | 'xl' | '2xl';
export type ButtonVariant = 'default' | 'outline' | 'secondary' | 'ghost' | 'link';

// Component prop types
export interface BaseComponentProps {
  className?: string;
  id?: string;
  'data-testid'?: string;
}

export interface ClickableComponentProps extends BaseComponentProps {
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
}

// Configuration types
export interface AppConfig {
  name: string;
  description: string;
  version: string;
  author: string;
  repository: string;
  homepage: string;
  support: {
    email: string;
    docs: string;
    community: string;
  };
  social: SocialLink[];
  features: {
    newsletter: boolean;
    analytics: boolean;
    darkMode: boolean;
    i18n: boolean;
  };
}
