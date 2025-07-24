import React from 'react';
import * as Icons from 'simple-icons';

// Types
interface IconProps {
  iconName?: string;
  customSvg?: string;
  size?: number;
  className?: string;
  color?: string;
}

// Helper function to get the correct asset path for both local and production
const getAssetPath = (path: string) => {
  // For Astro, we can use the path directly since it handles asset resolution
  return path;
};

// Icon Component that handles both simple-icons and custom SVGs with brand colors
export const Icon: React.FC<IconProps> = ({
  iconName,
  customSvg,
  size = 32,
  className = "",
  color
}) => {
  // Handle custom SVG files
  if (customSvg) {
    return (
      <div 
        className={`${className} group-hover:scale-110 transition-transform duration-300`} 
        style={{ width: size, height: size }}
      >
        <img 
          src={getAssetPath(customSvg)} 
          alt={`${customSvg.includes('aws') ? 'AWS' : customSvg.includes('gcp') ? 'Google Cloud Platform' : customSvg.includes('azure') ? 'Microsoft Azure' : 'Icon'}`}
          width={size} 
          height={size} 
          className="w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300" 
        />
      </div>
    );
  }

  // Handle simple-icons with brand colors
  if (iconName) {
    const icon = (Icons as any)[iconName];
    if (!icon) {
      console.warn(`Icon "${iconName}" not found in simple-icons`);
      return (
        <div 
          className={`w-8 h-8 bg-gray-600 rounded flex items-center justify-center text-xs text-white ${className}`} 
          style={{ width: size, height: size }}
        >
          ?
        </div>
      );
    }
    
    return (
      <svg 
        role="img" 
        viewBox="0 0 24 24" 
        width={size} 
        height={size} 
        className={`${className} group-hover:scale-110 opacity-90 group-hover:opacity-100 transition-opacity duration-300`} 
        fill={color || "currentColor"}
      >
        <path d={icon.path} />
      </svg>
    );
  }
  
  return null;
};
