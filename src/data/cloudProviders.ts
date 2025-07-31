// Cloud provider configurations extracted from index.astro
import type { CloudProvider } from '../types/data';

export const cloudProviders: CloudProvider[] = [
  {
    name: "AWS",
    id: "aws-provider",
    logo: "aws",
    customSvg: "/icons/aws-svgrepo-com.svg",
    color: "#FF9900",
    description: "Amazon Web Services",
    gradient: "from-orange-500 to-yellow-500",
    features: ["EC2 Instances", "S3 Storage", "Lambda Functions", "RDS Databases"],
    status: "active"
  },
  {
    name: "Google Cloud",
    id: "gcp-provider", 
    logo: "gcp",
    customSvg: "/icons/gcp-svgrepo-com.svg",
    color: "#4285F4",
    description: "Google Cloud Platform",
    gradient: "from-blue-500 to-cyan-500",
    features: ["Compute Engine", "Cloud Storage", "Cloud Functions", "Cloud SQL"],
    status: "active"
  },
  {
    name: "Azure",
    id: "azure-provider",
    logo: "azure",
    customSvg: "/icons/azure-svgrepo-com.svg",
    color: "#0078D4", 
    description: "Microsoft Azure",
    gradient: "from-blue-600 to-blue-400",
    features: ["Virtual Machines", "Blob Storage", "Azure Functions", "SQL Database"],
    status: "active"
  },
  {
    name: "DigitalOcean",
    id: "do-provider",
    logo: "digitalocean",
    iconName: "siDigitalocean",
    color: "#0080FF",
    description: "DigitalOcean Cloud",
    gradient: "from-blue-500 to-blue-300",
    features: ["Droplets", "Spaces", "Functions", "Managed Databases"],
    status: "active"
  }
];

// Main cloud providers for hero section
export const heroCloudProviders = cloudProviders.slice(0, 4);
