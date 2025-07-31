'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { ThemeContextValue, ThemeMode, ThemeProviderProps } from '../types';

// Create the theme context
const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

// Default storage key for theme persistence
const DEFAULT_STORAGE_KEY = 'openconsole-theme';
const DEFAULT_ATTRIBUTE = 'data-theme';

// System theme detection utility
const getSystemTheme = (): 'light' | 'dark' => {
  if (typeof window === 'undefined') return 'dark'; // SSR fallback
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

// Theme resolution utility
const resolveTheme = (theme: ThemeMode, systemTheme: 'light' | 'dark'): 'light' | 'dark' => {
  return theme === 'system' ? systemTheme : theme;
};

/**
 * ThemeProvider component that manages theme state and persistence
 * 
 * Features:
 * - Automatic system theme detection
 * - localStorage persistence
 * - Smooth theme transitions
 * - SSR compatibility
 * - TypeScript safety
 */
export function ThemeProvider({
  children,
  defaultTheme = 'system',
  storageKey = DEFAULT_STORAGE_KEY,
  attribute = DEFAULT_ATTRIBUTE,
  enableSystem = true,
  disableTransitionOnChange = false
}: ThemeProviderProps) {
  // State for current theme and system theme
  const [theme, setThemeState] = useState<ThemeMode>(defaultTheme);
  const [systemTheme, setSystemTheme] = useState<'light' | 'dark'>('dark');
  const [mounted, setMounted] = useState(false);

  // Calculate resolved theme
  const resolvedTheme = resolveTheme(theme, systemTheme);

  // Initialize theme from localStorage and system preferences
  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      // Get stored theme preference
      const storedTheme = localStorage.getItem(storageKey) as ThemeMode | null;
      
      // Get system theme
      const currentSystemTheme = getSystemTheme();
      setSystemTheme(currentSystemTheme);

      // Determine initial theme
      let initialTheme: ThemeMode = defaultTheme;
      
      if (storedTheme && (storedTheme === 'light' || storedTheme === 'dark' || (storedTheme === 'system' && enableSystem))) {
        initialTheme = storedTheme;
      } else if (!storedTheme && enableSystem) {
        initialTheme = 'system';
      }

      setThemeState(initialTheme);
      
      // Apply theme to document
      const resolved = resolveTheme(initialTheme, currentSystemTheme);
      applyThemeToDocument(resolved, disableTransitionOnChange);
      
      setMounted(true);
    } catch (error) {
      console.warn('Failed to initialize theme:', error);
      setMounted(true);
    }
  }, [defaultTheme, storageKey, enableSystem, disableTransitionOnChange]);

  // Listen for system theme changes
  useEffect(() => {
    if (typeof window === 'undefined' || !enableSystem) return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const handleSystemThemeChange = (e: MediaQueryListEvent) => {
      const newSystemTheme = e.matches ? 'dark' : 'light';
      setSystemTheme(newSystemTheme);
      
      // If current theme is 'system', update the document
      if (theme === 'system') {
        applyThemeToDocument(newSystemTheme, disableTransitionOnChange);
      }
    };

    // Modern browsers
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleSystemThemeChange);
      return () => mediaQuery.removeEventListener('change', handleSystemThemeChange);
    }
    // Legacy browsers
    else {
      mediaQuery.addListener(handleSystemThemeChange);
      return () => mediaQuery.removeListener(handleSystemThemeChange);
    }
  }, [theme, enableSystem, disableTransitionOnChange]);

  // Apply theme changes to document
  useEffect(() => {
    if (!mounted) return;
    
    const resolved = resolveTheme(theme, systemTheme);
    applyThemeToDocument(resolved, disableTransitionOnChange);
    
    // Persist theme preference
    try {
      localStorage.setItem(storageKey, theme);
    } catch (error) {
      console.warn('Failed to persist theme preference:', error);
    }
  }, [theme, systemTheme, mounted, storageKey, disableTransitionOnChange]);

  // Theme application utility
  const applyThemeToDocument = useCallback((resolvedTheme: 'light' | 'dark', disableTransition: boolean) => {
    if (typeof window === 'undefined') return;

    const root = document.documentElement;
    
    // Disable transitions during theme change if requested
    if (disableTransition) {
      const css = document.createElement('style');
      css.appendChild(document.createTextNode(
        `*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}`
      ));
      document.head.appendChild(css);
      
      // Force a reflow
      (() => window.getComputedStyle(css).opacity)();
      
      // Remove after transition would have completed
      setTimeout(() => {
        document.head.removeChild(css);
      }, 1);
    }

    // Apply theme attribute
    root.setAttribute(attribute, resolvedTheme);
    
    // Apply theme class for compatibility
    root.classList.remove('light', 'dark');
    root.classList.add(resolvedTheme);
    
    // Set CSS custom property for dynamic styling
    root.style.setProperty('--theme', resolvedTheme);
    
    // Emit custom event for components that need to react to theme changes
    window.dispatchEvent(new CustomEvent('themechange', {
      detail: { theme: resolvedTheme, mode: theme }
    }));
  }, [attribute, theme]);

  // Theme setter with validation
  const setTheme = useCallback((newTheme: ThemeMode) => {
    if (!mounted) return;
    
    // Validate theme value
    const validThemes: ThemeMode[] = enableSystem ? ['light', 'dark', 'system'] : ['light', 'dark'];
    
    if (!validThemes.includes(newTheme)) {
      console.warn(`Invalid theme: ${newTheme}. Valid themes:`, validThemes);
      return;
    }
    
    setThemeState(newTheme);
  }, [mounted, enableSystem]);

  // Theme toggler
  const toggleTheme = useCallback(() => {
    if (!mounted) return;
    
    if (enableSystem) {
      // Cycle through: light -> dark -> system -> light
      const themeOrder: ThemeMode[] = ['light', 'dark', 'system'];
      const currentIndex = themeOrder.indexOf(theme);
      const nextIndex = (currentIndex + 1) % themeOrder.length;
      setTheme(themeOrder[nextIndex]);
    } else {
      // Toggle between light and dark
      setTheme(theme === 'light' ? 'dark' : 'light');
    }
  }, [theme, setTheme, mounted, enableSystem]);

  // Context value
  const contextValue: ThemeContextValue = {
    theme,
    resolvedTheme,
    toggleTheme,
    setTheme,
    systemTheme
  };

  // Don't render children until mounted to prevent hydration mismatch
  if (!mounted) {
    return null;
  }

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * Hook to access theme context
 * 
 * @throws {Error} If used outside of ThemeProvider
 * @returns {ThemeContextValue} The current theme context value
 */
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  
  if (context === undefined) {
    throw new Error(
      'useTheme must be used within a ThemeProvider. ' +
      'Make sure to wrap your component tree with <ThemeProvider>.'
    );
  }
  
  return context;
}

/**
 * Hook to get the current resolved theme (light/dark only)
 * Useful for components that need to know the actual theme without the full context
 * 
 * @returns {'light' | 'dark'} The resolved theme
 */
export function useResolvedTheme(): 'light' | 'dark' {
  const { resolvedTheme } = useTheme();
  return resolvedTheme;
}

/**
 * Hook to check if a specific theme is active
 * 
 * @param targetTheme - The theme to check for
 * @returns {boolean} Whether the target theme is active
 */
export function useIsTheme(targetTheme: 'light' | 'dark'): boolean {
  const { resolvedTheme } = useTheme();
  return resolvedTheme === targetTheme;
}

/**
 * Higher-order component to wrap components with theme context
 * Useful for ensuring theme context is available in isolated components
 */
export function withTheme<P extends object>(
  Component: React.ComponentType<P>,
  themeProviderProps?: Partial<ThemeProviderProps>
) {
  const WrappedComponent = (props: P) => (
    <ThemeProvider {...themeProviderProps}>
      <Component {...props} />
    </ThemeProvider>
  );
  
  WrappedComponent.displayName = `withTheme(${Component.displayName || Component.name})`;
  
  return WrappedComponent;
}

// Default export for convenience
export default ThemeProvider;
