// Smart cloud provider icon resolver component
import React from 'react';
import type { CloudProvider } from '../../types/data';
import { generateAssetPath } from '../../utils/seo';

interface Props {
  provider: CloudProvider;
  size?: number;
  className?: string;
}

export function CloudProviderIcon({ provider, size = 24, className = '' }: Props) {
  // Custom SVG takes priority
  if (provider.customSvg) {
    // Get base URL from meta environment, fallback to '/'
    const baseUrl = (import.meta as any).env?.BASE_URL || '/';
    const iconPath = generateAssetPath(provider.customSvg, baseUrl);
    
    return (
      <img
        src={iconPath}
        alt={`${provider.name} logo`}
        width={size}
        height={size}
        className={`object-contain transition-transform duration-300 group-hover:scale-110 ${className}`}
        style={{ color: provider.color }}
      />
    );
  }

  // Fallback to iconName with brand color
  if (provider.iconName) {
    return (
      <div 
        className={`flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${className}`}
        style={{ width: size, height: size, color: provider.color }}
      >
        <span 
          className="font-bold"
          style={{ fontSize: size * 0.6 }}
        >
          {provider.iconName}
        </span>
      </div>
    );
  }

  // Ultimate fallback - provider initials
  return (
    <div
      className={`flex items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 transition-transform duration-300 group-hover:scale-110 ${className}`}
      style={{ width: size, height: size }}
    >
      <span 
        className="text-white font-bold" 
        style={{ fontSize: size * 0.4 }}
      >
        {provider.name.charAt(0)}
      </span>
    </div>
  );
}
