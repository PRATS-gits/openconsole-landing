// Smart cloud provider icon resolver component
import React from 'react';
import type { CloudProvider } from '../../types/data';

interface Props {
  provider: CloudProvider;
  size?: number;
  className?: string;
}

export function CloudProviderIcon({ provider, size = 24, className = '' }: Props) {
  // Handle external SVG URLs (R2/S3) or local custom SVGs
  if (provider.customSvg) {
    return (
      <img
        src={provider.customSvg}
        alt={`${provider.name} logo`}
        width={size}
        height={size}
        className={`object-contain transition-transform duration-300 group-hover:scale-110 ${className}`}
        style={{ 
          filter: provider.color ? `drop-shadow(0 0 8px ${provider.color}20)` : undefined 
        }}
        crossOrigin="anonymous"
        loading="lazy"
      />
    );
  }

  // Fallback - provider initials with brand color
  return (
    <div
      className={`flex items-center justify-center rounded-lg transition-transform duration-300 group-hover:scale-110 ${className}`}
      style={{ 
        width: size, 
        height: size, 
        backgroundColor: provider.color || '#6B7280',
        color: 'white'
      }}
    >
      <span 
        className="font-bold" 
        style={{ fontSize: size * 0.4 }}
      >
        {provider.name.charAt(0)}
      </span>
    </div>
  );
}
