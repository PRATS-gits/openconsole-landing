import { useState, useEffect, useCallback, useRef } from 'react';
import type { MediaQueryResult, UseMediaQueryOptions } from '../types';

/**
 * Custom hook for responsive design with media queries
 * 
 * Features:
 * - SSR-safe implementation
 * - Cleanup on unmount
 * - TypeScript support
 * - Performance optimized
 * - Configurable options
 * 
 * @param query - The media query string to match
 * @param options - Configuration options
 * @returns {boolean} Whether the media query matches
 */
export function useMediaQuery(
  query: string,
  options: UseMediaQueryOptions = {}
): boolean {
  const {
    defaultMatches = false,
    matchMedia = typeof window !== 'undefined' ? window.matchMedia : undefined
  } = options;

  // State to track if the query matches
  const [matches, setMatches] = useState<boolean>(defaultMatches);
  
  // Ref to store the MediaQueryList instance
  const mediaQueryRef = useRef<MediaQueryList | null>(null);
  
  // Ref to track if component is mounted
  const mountedRef = useRef<boolean>(false);

  // Handler for media query changes
  const handleChange = useCallback((event: MediaQueryListEvent) => {
    if (mountedRef.current) {
      setMatches(event.matches);
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    
    // Early return for SSR or if no matchMedia available
    if (!matchMedia) {
      return;
    }

    try {
      // Create MediaQueryList
      const mediaQueryList = matchMedia(query);
      mediaQueryRef.current = mediaQueryList;
      
      // Set initial state
      setMatches(mediaQueryList.matches);
      
      // Add listener for changes
      if (mediaQueryList.addEventListener) {
        // Modern browsers
        mediaQueryList.addEventListener('change', handleChange);
      } else {
        // Legacy browsers (IE, older Safari)
        mediaQueryList.addListener(handleChange);
      }
      
      // Cleanup function
      return () => {
        if (mediaQueryList.removeEventListener) {
          mediaQueryList.removeEventListener('change', handleChange);
        } else {
          mediaQueryList.removeListener(handleChange);
        }
        mediaQueryRef.current = null;
      };
    } catch (error) {
      console.warn('useMediaQuery: Invalid media query:', query, error);
    }

    // Cleanup mounted ref
    return () => {
      mountedRef.current = false;
    };
  }, [query, matchMedia, handleChange]);

  return matches;
}

/**
 * Hook for common responsive breakpoints
 * Based on Tailwind CSS default breakpoints
 */
export function useBreakpoints() {
  const isXs = useMediaQuery('(max-width: 639px)');
  const isSm = useMediaQuery('(min-width: 640px) and (max-width: 767px)');
  const isMd = useMediaQuery('(min-width: 768px) and (max-width: 1023px)');
  const isLg = useMediaQuery('(min-width: 1024px) and (max-width: 1279px)');
  const isXl = useMediaQuery('(min-width: 1280px) and (max-width: 1535px)');
  const is2Xl = useMediaQuery('(min-width: 1536px)');
  
  // Semantic breakpoints
  const isMobile = useMediaQuery('(max-width: 767px)');
  const isTablet = useMediaQuery('(min-width: 768px) and (max-width: 1023px)');
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  
  // Touch device detection
  const isTouchDevice = useMediaQuery('(hover: none) and (pointer: coarse)');
  
  // Reduced motion preference
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  
  // High contrast preference
  const prefersHighContrast = useMediaQuery('(prefers-contrast: high)');
  
  // Current breakpoint name
  const getCurrentBreakpoint = (): string => {
    if (isXs) return 'xs';
    if (isSm) return 'sm';
    if (isMd) return 'md';
    if (isLg) return 'lg';
    if (isXl) return 'xl';
    if (is2Xl) return '2xl';
    return 'unknown';
  };

  return {
    // Specific breakpoints
    isXs,
    isSm,
    isMd,
    isLg,
    isXl,
    is2Xl,
    
    // Semantic breakpoints
    isMobile,
    isTablet,
    isDesktop,
    
    // Device characteristics
    isTouchDevice,
    
    // User preferences
    prefersReducedMotion,
    prefersHighContrast,
    
    // Utility
    current: getCurrentBreakpoint(),
    
    // Helper methods
    isAtLeast: (breakpoint: 'sm' | 'md' | 'lg' | 'xl' | '2xl') => {
      switch (breakpoint) {
        case 'sm': return !isXs;
        case 'md': return isDesktop || isTablet;
        case 'lg': return isDesktop;
        case 'xl': return isXl || is2Xl;
        case '2xl': return is2Xl;
        default: return false;
      }
    },
    
    isAtMost: (breakpoint: 'xs' | 'sm' | 'md' | 'lg' | 'xl') => {
      switch (breakpoint) {
        case 'xs': return isXs;
        case 'sm': return isMobile;
        case 'md': return !isDesktop;
        case 'lg': return !isXl && !is2Xl;
        case 'xl': return !is2Xl;
        default: return false;
      }
    }
  };
}

/**
 * Hook for detecting device orientation
 */
export function useOrientation() {
  const isPortrait = useMediaQuery('(orientation: portrait)');
  const isLandscape = useMediaQuery('(orientation: landscape)');
  
  return {
    isPortrait,
    isLandscape,
    orientation: isPortrait ? 'portrait' : 'landscape'
  } as const;
}

/**
 * Hook for detecting print media
 */
export function usePrintMedia() {
  const isPrint = useMediaQuery('print');
  const isScreen = useMediaQuery('screen');
  
  return {
    isPrint,
    isScreen
  };
}

/**
 * Hook for container queries (experimental)
 * Note: This requires CSS Container Queries support
 */
export function useContainerQuery(
  containerName: string,
  query: string
): boolean {
  return useMediaQuery(`@container ${containerName} (${query})`);
}
