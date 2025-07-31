// Integration configurations extracted from index.astro
import type { Integration } from '../types/data';

export const integrations: Integration[] = [
  {
    name: "AWS",
    id: "aws-integration",
    icon: "aws",
    status: "Connected",
    description: "Connect and manage your AWS resources seamlessly",
    customSvg: "https://openconsole-objects.panotech.uk/aws-svgrepo-com.svg",
    color: "#FF9900",
    gradient: "from-orange-500 to-yellow-500",
    features: ["EC2 Management", "S3 Storage", "Lambda Functions", "Auto Scaling"],
    category: "cloud-provider"
  },
  {
    name: "Google Cloud",
    id: "gcp-integration",
    icon: "gcp",
    status: "Connected", 
    description: "Integrate with Google Cloud Platform services",
    customSvg: "https://openconsole-objects.panotech.uk/GCP.svg",
    color: "#4285F4",
    gradient: "from-blue-500 to-cyan-500",
    features: ["Compute Engine", "Cloud Storage", "BigQuery", "Cloud Functions"],
    category: "cloud-provider"
  },
  {
    name: "Azure",
    id: "azure-integration",
    icon: "azure", 
    status: "Connected",
    description: "Connect with Microsoft Azure cloud services", 
    customSvg: "https://openconsole-objects.panotech.uk/azure1-svgrepo-com.svg",
    color: "#0078D4",
    gradient: "from-blue-600 to-blue-400",
    features: ["Virtual Machines", "Blob Storage", "Azure Functions", "Cosmos DB"],
    category: "cloud-provider"
  },
  {
    name: "Docker",
    id: "docker-integration",
    icon: "docker",
    status: "Available",
    description: "Container management and orchestration",
    iconName: "siDocker",
    color: "#2496ED",
    gradient: "from-blue-500 to-blue-300",
    features: ["Container Deployment", "Image Management", "Registry Integration", "Multi-stage Builds"],
    category: "devops"
  },
  {
    name: "Kubernetes",
    id: "k8s-integration", 
    icon: "kubernetes",
    status: "Available",
    description: "Container orchestration platform",
    iconName: "siKubernetes",
    color: "#326CE5",
    gradient: "from-blue-600 to-indigo-500",
    features: ["Pod Management", "Service Discovery", "Auto Scaling", "Rolling Updates"],
    category: "devops"
  },
  {
    name: "GitHub",
    id: "github-integration",
    icon: "github",
    status: "Available", 
    description: "Source code management and CI/CD",
    iconName: "siGithub",
    color: "#ffffff",
    gradient: "from-gray-700 to-black",
    features: ["Repository Management", "Actions CI/CD", "Issue Tracking", "Pull Requests"],
    category: "devops"
  },
  {
    name: "GitLab",
    id: "gitlab-integration",
    icon: "gitlab",
    status: "Available",
    description: "Complete DevOps platform",
    iconName: "siGitlab", 
    color: "#FCA326",
    gradient: "from-orange-500 to-red-500",
    features: ["Git Repository", "CI/CD Pipelines", "Container Registry", "Issue Boards"],
    category: "devops"
  },
  {
    name: "Terraform",
    id: "terraform-integration",
    icon: "terraform",
    status: "Available",
    description: "Infrastructure as Code platform",
    iconName: "siTerraform",
    color: "#7B42BC", 
    gradient: "from-purple-600 to-purple-400",
    features: ["Infrastructure Provisioning", "State Management", "Plan Validation", "Module Registry"],
    category: "devops"
  },
  {
    name: "MongoDB",
    id: "mongodb-integration",
    icon: "mongodb",
    status: "Available",
    description: "NoSQL document database",
    iconName: "siMongodb",
    color: "#47A248",
    gradient: "from-green-600 to-green-400",
    features: ["Document Storage", "Atlas Integration", "Aggregation Pipelines", "Replica Sets"],
    category: "database"
  },
  {
    name: "PostgreSQL", 
    id: "postgresql-integration",
    icon: "postgresql",
    status: "Available",
    description: "Advanced relational database",
    iconName: "siPostgresql",
    color: "#336791",
    gradient: "from-blue-700 to-blue-500",
    features: ["ACID Compliance", "Advanced Indexing", "JSON Support", "Extensions"],
    category: "database"
  },
  {
    name: "Redis",
    id: "redis-integration", 
    icon: "redis",
    status: "Available",
    description: "In-memory data structure store",
    iconName: "siRedis",
    color: "#DC382D",
    gradient: "from-red-600 to-red-400",
    features: ["Caching", "Session Storage", "Pub/Sub", "Streams"],
    category: "database"
  },
  {
    name: "Prometheus",
    id: "prometheus-integration",
    icon: "prometheus",
    status: "Available", 
    description: "Monitoring and alerting toolkit", 
    iconName: "siPrometheus",
    color: "#E6522C",
    gradient: "from-orange-600 to-orange-400",
    features: ["Metrics Collection", "Alerting Rules", "PromQL Queries", "Service Discovery"],
    category: "Monitoring"
  }
];// Filter integrations by category
export const cloudIntegrations = integrations.filter(i => i.category === 'cloud-provider');
export const devopsIntegrations = integrations.filter(i => i.category === 'devops');
export const databaseIntegrations = integrations.filter(i => i.category === 'database'); 
export const monitoringIntegrations = integrations.filter(i => i.category === 'Monitoring');
