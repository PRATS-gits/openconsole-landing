// Cloud provider configurations extracted from index.astro
import type { CloudProvider } from '../types/data';

export const cloudProviders: CloudProvider[] = [
  {
    name: "AWS",
    id: "aws-provider",
    logo: "aws",
    customSvg: "https://openconsole-objects.panotech.uk/aws-svgrepo-com.svg",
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
    customSvg: "https://openconsole-objects.panotech.uk/GCP.svg",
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
    customSvg: "https://openconsole-objects.panotech.uk/azure1-svgrepo-com.svg",
    color: "#0078D4", 
    description: "Microsoft Azure",
    gradient: "from-blue-600 to-blue-400",
    features: ["Virtual Machines", "Blob Storage", "Azure Functions", "SQL Database"],
    status: "active"
  }
];

export default cloudProviders;

// Main cloud providers for hero section
export const heroCloudProviders = cloudProviders.slice(0, 3);
