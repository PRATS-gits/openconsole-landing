// Feature definitions extracted from index.astro  
import type { Feature } from '../types/data';

export const features: Feature[] = [
  {
    icon: "Rocket",
    title: "One-Click Deploy",
    description: "Deploy applications across multiple cloud providers with a single click. No complex configurations needed.",
    gradient: "from-blue-500 to-cyan-500",
    benefits: [
      "Faster deployment", 
      "Reduced complexity", 
      "Multi-cloud support",
      "Zero configuration"
    ]
  },
  {
    icon: "Globe", 
    title: "Multi-Cloud Support",
    description: "Native integrations with AWS, GCP, Azure, and more. Switch providers without changing your workflow.",
    gradient: "from-green-500 to-emerald-500",
    benefits: [
      "Vendor flexibility",
      "Cost optimization", 
      "Risk mitigation",
      "Global reach"
    ]
  },
  {
    icon: "Lock",
    title: "Enterprise Security", 
    description: "Bank-level security with end-to-end encryption, compliance monitoring, and access controls.",
    gradient: "from-purple-500 to-pink-500",
    benefits: [
      "End-to-end encryption",
      "Compliance monitoring",
      "Access controls", 
      "Audit logs"
    ]
  },
  {
    icon: "Code2",
    title: "Developer Experience",
    description: "Intuitive APIs, comprehensive SDKs, and detailed documentation. Built by developers, for developers.",
    gradient: "from-orange-500 to-red-500", 
    benefits: [
      "Intuitive APIs",
      "Comprehensive SDKs",
      "Detailed documentation",
      "Developer-first design"
    ]
  },
  {
    icon: "Zap",
    title: "Real-time Monitoring",
    description: "Monitor your infrastructure in real-time with beautiful dashboards and intelligent alerts.",
    gradient: "from-yellow-500 to-orange-500",
    benefits: [
      "Real-time metrics",
      "Beautiful dashboards", 
      "Intelligent alerts",
      "Performance insights"
    ]
  },
  {
    icon: "Users", 
    title: "Team Collaboration",
    description: "Collaborate with your team using shared workspaces, role-based permissions, and audit logs.",
    gradient: "from-indigo-500 to-purple-500",
    benefits: [
      "Shared workspaces",
      "Role-based permissions",
      "Audit logs",
      "Team management"
    ]
  }
];
