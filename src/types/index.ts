// Core application types for OpenConsole Astro application
// Enhanced type definitions for theme management, state management, and components

// Theme management types
export type ThemeMode = 'light' | 'dark' | 'system';

export interface ThemeContextValue {
  theme: ThemeMode;
  resolvedTheme: 'light' | 'dark'; // The actual resolved theme (light/dark, not system)
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  systemTheme: 'light' | 'dark';
}

// Animation and interaction types
export interface AnimationVariant {
  hidden: Record<string, any>;
  visible: Record<string, any>;
  hover?: Record<string, any>;
  tap?: Record<string, any>;
}

export interface AnimationControls {
  isAnimating: boolean;
  startAnimation: () => void;
  stopAnimation: () => void;
  toggleAnimation: () => void;
  reset: () => void;
}

// Application state management
export interface AppState {
  theme: ThemeMode;
  isLoading: boolean;
  notifications: AppNotification[];
  user?: UserProfile;
  preferences: UserPreferences;
}

export interface AppNotification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
  persistent?: boolean;
  action?: {
    label: string;
    onClick: () => void;
  };
  timestamp: Date;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'admin' | 'user' | 'viewer';
  subscription?: 'free' | 'pro' | 'enterprise';
}

export interface UserPreferences {
  theme: ThemeMode;
  animations: boolean;
  notifications: boolean;
  newsletter: boolean;
  language: string;
  timezone: string;
}

// Component prop interfaces for sections
export interface HeroProps {
  className?: string;
  variant?: 'default' | 'minimal' | 'centered';
  showCloudProviders?: boolean;
}

export interface FeaturesProps {
  className?: string;
  layout?: 'grid' | 'list' | 'carousel';
  showBenefits?: boolean;
}

export interface IntegrationsProps {
  className?: string;
  category?: string;
  showStats?: boolean;
  limit?: number;
}

export interface PricingProps {
  className?: string;
  billing?: 'monthly' | 'yearly';
  showComparison?: boolean;
}

export interface NewsletterProps {
  className?: string;
  variant?: 'default' | 'minimal' | 'hero';
  showBenefits?: boolean;
}

export interface FooterProps {
  className?: string;
  variant?: 'default' | 'minimal';
  showNewsletter?: boolean;
}

// Component prop interfaces for common components
export interface CloudCardProps {
  provider: import('./data').CloudProvider;
  className?: string;
  variant?: 'default' | 'compact' | 'featured';
  showStatus?: boolean;
  interactive?: boolean;
}

export interface FeatureCardProps {
  feature: import('./data').Feature;
  className?: string;
  index?: number;
  variant?: 'default' | 'compact' | 'highlighted';
  showBenefits?: boolean;
}

export interface PricingCardProps {
  plan: import('./data').PricingPlan;
  className?: string;
  index?: number;
  highlighted?: boolean;
  billing?: 'monthly' | 'yearly';
}

export interface StatCardProps {
  stat: import('./data').Stat;
  className?: string;
  variant?: 'default' | 'compact' | 'featured';
  showTrend?: boolean;
}

export interface IntegrationCardProps {
  integration: import('./data').Integration;
  className?: string;
  variant?: 'default' | 'compact' | 'grid';
  showFeatures?: boolean;
}

export interface LoadingSpinnerProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  color?: string;
  text?: string;
}

// Icon component props
export interface IconProps {
  iconName?: string;
  customSvg?: string;
  size?: number;
  className?: string;
  color?: string;
  variant?: 'default' | 'branded' | 'outline';
}

// Hook return types
export interface MediaQueryResult {
  matches: boolean;
  media: string;
}

export interface UseMediaQueryOptions {
  defaultMatches?: boolean;
  matchMedia?: (query: string) => MediaQueryList;
}

export interface UseAnimationOptions {
  autoStart?: boolean;
  duration?: number;
  delay?: number;
}

export interface UseLocalStorageOptions<T> {
  defaultValue: T;
  serialize?: (value: T) => string;
  deserialize?: (value: string) => T;
}

// Context provider props
export interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: ThemeMode;
  storageKey?: string;
  attribute?: string;
  enableSystem?: boolean;
  disableTransitionOnChange?: boolean;
}

// Event handler types
export type ThemeChangeHandler = (theme: ThemeMode) => void;
export type NotificationHandler = (notification: Omit<AppNotification, 'id' | 'timestamp'>) => void;
export type AnimationCompleteHandler = () => void;

// Utility types for better TypeScript support
export type Prettify<T> = {
  [K in keyof T]: T[K];
} & {};

export type WithRequired<T, K extends keyof T> = T & Required<Pick<T, K>>;

export type WithOptional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

// Error handling types
export interface AppError {
  code: string;
  message: string;
  details?: Record<string, any>;
  stack?: string;
}

export interface ErrorBoundaryState {
  hasError: boolean;
  error?: AppError;
}

// Performance monitoring types
export interface PerformanceMetrics {
  loadTime: number;
  renderTime: number;
  interactionTime: number;
  memoryUsage?: number;
  bundleSize?: number;
}

// Feature flag types
export interface FeatureFlags {
  newDesign: boolean;
  advancedAnalytics: boolean;
  betaFeatures: boolean;
  experimentalUI: boolean;
  darkModeAutoSwitch: boolean;
}

// Configuration types
export interface AppConfiguration {
  environment: 'development' | 'staging' | 'production';
  apiBaseUrl: string;
  features: FeatureFlags;
  analytics: {
    enabled: boolean;
    trackingId?: string;
  };
  support: {
    email: string;
    docs: string;
    community: string;
  };
}

// Export everything from data types as well
export * from './data';
