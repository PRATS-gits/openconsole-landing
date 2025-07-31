// Simple Icons wrapper component with enhanced functionality
import React from 'react';

interface Props {
  iconName: string;
  size?: number;
  color?: string;
  className?: string;
}

export function SimpleIconRenderer({ iconName, size = 24, color, className = '' }: Props) {
  // For now, we'll use a simple text fallback since we don't want to bundle all simple-icons
  // In a real implementation, you could dynamically import specific icons
  
  const iconMap: Record<string, string> = {
    'aws': 'AWS',
    'gcp': 'GCP', 
    'azure': 'AZ',
    'digitalocean': 'DO',
    'docker': '🐳',
    'kubernetes': '☸️',
    'github': '📁',
    'gitlab': '🦊',
    'terraform': '🏗️',
    'mongodb': '🍃',
    'postgresql': '🐘',
    'redis': '◆',
    'prometheus': '🔥'
  };

  const displayIcon = iconMap[iconName.toLowerCase()] || iconName.charAt(0).toUpperCase();

  return (
    <div 
      className={`flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${className}`}
      style={{ 
        width: size, 
        height: size, 
        color: color || 'currentColor',
        fontSize: size * 0.6
      }}
    >
      {displayIcon}
    </div>
  );
}
