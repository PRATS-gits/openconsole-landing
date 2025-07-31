// SEO utility functions for enhanced page optimization
export function generateMetaDescription(sections: string[]): string {
  return `OpenConsole: ${sections.join(', ')}. Deploy faster, scale smarter with unified cloud management.`;
}

export function generateStructuredData(title: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": title,
    "description": description,
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock"
    },
    "creator": {
      "@type": "Organization",
      "name": "OpenConsole",
      "url": "https://openconsole.dev"
    },
    "featureList": [
      "Multi-cloud deployment",
      "Real-time monitoring", 
      "Automated scaling",
      "Security management",
      "Cost optimization"
    ]
  };
}

export function generatePageKeywords(baseKeywords: string[], additionalKeywords: string[] = []): string {
  const allKeywords = [...baseKeywords, ...additionalKeywords];
  return allKeywords.join(', ');
}

export function generateCanonicalUrl(baseUrl: string, path: string = ''): string {
  return new URL(path, baseUrl).href;
}

export function generateOpenGraphData(title: string, description: string, image: string, url: string) {
  return {
    "og:title": title,
    "og:description": description,
    "og:image": image,
    "og:url": url,
    "og:type": "website",
    "og:site_name": "OpenConsole"
  };
}

export function generateTwitterCardData(title: string, description: string, image: string) {
  return {
    "twitter:card": "summary_large_image",
    "twitter:title": title,
    "twitter:description": description,
    "twitter:image": image,
    "twitter:creator": "@openconsole"
  };
}

/**
 * Generate proper asset path with base URL for GitHub Pages deployment
 * @param assetPath - Relative asset path (e.g., "/icons/aws.svg")
 * @param baseUrl - Base URL from import.meta.env.BASE_URL
 * @returns Properly formatted asset path
 */
export function generateAssetPath(assetPath: string, baseUrl: string = '/'): string {
  // Remove leading slash from asset path if present
  const cleanAssetPath = assetPath.startsWith('/') ? assetPath.substring(1) : assetPath;
  
  // Ensure base URL ends with slash
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  
  return `${cleanBaseUrl}${cleanAssetPath}`;
}
