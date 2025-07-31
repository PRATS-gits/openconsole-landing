// Pricing plan definitions extracted from index.astro
import type { PricingPlan } from '../types/data';

export const pricingPlans: PricingPlan[] = [
  {
    name: "Starter",
    price: 0,
    period: "month",
    popular: false,
    description: "Perfect for personal projects and small teams getting started",
    features: [
      "Up to 5 deployments/month",
      "1 team member",
      "Community support",
      "Basic monitoring",
      "Standard templates"
    ],
    limitations: [
      "Limited deployment quota",
      "Basic features only",
      "Community support only"
    ],
    buttonText: "Get Started",
    buttonVariant: "outline" as const
  },
  {
    name: "Pro",
    price: 29,
    period: "month", 
    popular: true,
    description: "Everything you need to scale your applications",
    features: [
      "Unlimited deployments",
      "Up to 10 team members",
      "Priority support",
      "Advanced monitoring",
      "Custom templates",
      "CI/CD integrations",
      "Staging environments"
    ],
    limitations: [],
    buttonText: "Start Pro Trial",
    buttonVariant: "default" as const
  },
  {
    name: "Enterprise",
    price: 99,
    period: "month",
    popular: false, 
    description: "Advanced features for large organizations",
    features: [
      "Everything in Pro",
      "Unlimited team members",
      "24/7 dedicated support",
      "Custom integrations",
      "On-premise deployment",
      "Advanced security",
      "SLA guarantees",
      "Custom contracts"
    ],
    limitations: [],
    buttonText: "Contact Sales", 
    buttonVariant: "outline" as const
  }
];
