// Application constants and configuration data
import type { AppConfig, SEOData, SocialLink, NavigationItem } from '../types/data';

export const APP_CONFIG: AppConfig = {
  name: "OpenConsole",
  description: "The ultimate cloud deployment platform for developers",
  version: "1.0.0",
  author: "OpenConsole Team",
  repository: "https://github.com/openconsole/platform",
  homepage: "https://openconsole.dev",
  support: {
    email: "support@openconsole.dev",
    docs: "https://docs.openconsole.dev",
    community: "https://community.openconsole.dev"
  },
  social: [
    {
      name: "GitHub",
      href: "https://github.com/openconsole",
      icon: "siGithub"
    },
    {
      name: "Twitter",
      href: "https://twitter.com/openconsole",
      icon: "siTwitter"
    },
    {
      name: "Discord",
      href: "https://discord.gg/openconsole",
      icon: "siDiscord"
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com/company/openconsole",
      icon: "siLinkedin"
    }
  ],
  features: {
    newsletter: true,
    analytics: true,
    darkMode: true,
    i18n: false
  }
};

export const DEFAULT_SEO: SEOData = {
  title: "OpenConsole - The Ultimate Cloud Deployment Platform",
  description: "Deploy applications across multiple cloud providers with a single click. Multi-cloud support, enterprise security, and developer-first experience.",
  keywords: [
    "cloud deployment",
    "multi-cloud",
    "aws",
    "gcp", 
    "azure",
    "digitalocean",
    "kubernetes",
    "docker",
    "devops",
    "infrastructure",
    "deployment automation",
    "cloud management"
  ],
  ogImage: "/og-image.png",
  twitterCard: "summary_large_image"
};

export const NAVIGATION_ITEMS: NavigationItem[] = [
  {
    name: "Features",
    href: "#features"
  },
  {
    name: "Integrations", 
    href: "#integrations"
  },
  {
    name: "Pricing",
    href: "#pricing"
  },
  {
    name: "Docs",
    href: "https://docs.openconsole.dev",
    external: true
  },
  {
    name: "Blog",
    href: "/blog"
  }
];

export const SOCIAL_LINKS: SocialLink[] = APP_CONFIG.social;

// Animation configurations
export const ANIMATION_DELAYS = {
  HERO: 200,
  FEATURES: 400,
  INTEGRATIONS: 600,
  PRICING: 800,
  STATS: 1000
} as const;

export const ANIMATION_DURATIONS = {
  FAST: 300,
  NORMAL: 500,
  SLOW: 800
} as const;

// Theme and styling constants
export const GRADIENTS = {
  PRIMARY: "from-blue-600 to-purple-600",
  SECONDARY: "from-green-500 to-emerald-500", 
  ACCENT: "from-orange-500 to-red-500",
  HERO: "from-blue-900 via-purple-900 to-pink-900"
} as const;

export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  '2XL': 1536
} as const;
