import React from 'react';
import { useTheme, useBreakpoints } from '../../hooks';
import { Button } from '../ui/button';

interface ThemeToggleProps {
  className?: string;
  variant?: 'icon' | 'text' | 'both';
  size?: 'sm' | 'default' | 'lg';
}

/**
 * Theme toggle component demonstrating Phase 3 context and hooks integration
 * 
 * Features:
 * - Uses useTheme hook for theme management
 * - Uses useBreakpoints for responsive behavior
 * - Shows current theme state
 * - Accessible theme switching
 */
export function ThemeToggle({ 
  className = '', 
  variant = 'both',
  size = 'default'
}: ThemeToggleProps) {
  const { theme, resolvedTheme, toggleTheme } = useTheme();
  const { isMobile } = useBreakpoints();

  // Icons for different themes
  const getThemeIcon = () => {
    switch (resolvedTheme) {
      case 'light':
        return '☀️';
      case 'dark':
        return '🌙';
      default:
        return '🌓';
    }
  };

  // Theme labels
  const getThemeLabel = () => {
    switch (theme) {
      case 'light':
        return 'Light';
      case 'dark':
        return 'Dark';
      case 'system':
        return 'System';
      default:
        return 'Theme';
    }
  };

  // Next theme in cycle
  const getNextThemeLabel = () => {
    switch (theme) {
      case 'light':
        return 'Switch to Dark';
      case 'dark':
        return 'Switch to System';
      case 'system':
        return 'Switch to Light';
      default:
        return 'Toggle Theme';
    }
  };

  // Responsive variant based on screen size
  const displayVariant = isMobile && variant === 'both' ? 'icon' : variant;

  return (
    <Button
      onClick={toggleTheme}
      variant="outline"
      size={size}
      className={`
        group relative
        bg-white/5 hover:bg-white/10 
        border-white/20 hover:border-white/30
        text-white hover:text-blue-200
        transition-all duration-300
        ${className}
      `}
      aria-label={getNextThemeLabel()}
      title={getNextThemeLabel()}
    >
      {/* Theme icon */}
      {(displayVariant === 'icon' || displayVariant === 'both') && (
        <span 
          className="text-lg group-hover:scale-110 transition-transform duration-300"
          aria-hidden="true"
        >
          {getThemeIcon()}
        </span>
      )}
      
      {/* Theme text */}
      {(displayVariant === 'text' || displayVariant === 'both') && (
        <span className={displayVariant === 'both' ? 'ml-2' : ''}>
          {getThemeLabel()}
        </span>
      )}
      
      {/* Visual indicator for system theme */}
      {theme === 'system' && (
        <span 
          className="absolute -top-1 -right-1 w-2 h-2 bg-blue-400 rounded-full animate-pulse"
          aria-hidden="true"
          title="Following system theme"
        />
      )}
    </Button>
  );
}

export default ThemeToggle;
