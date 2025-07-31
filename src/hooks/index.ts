// Custom hooks for OpenConsole Astro application
// Centralized exports for easy importing

// Theme management hooks
export { useTheme, useResolvedTheme, useIsTheme, withTheme } from '../context/ThemeContext';

// Media query and responsive design hooks
export {
  useMediaQuery,
  useBreakpoints,
  useOrientation,
  usePrintMedia,
  useContainerQuery
} from './useMediaQuery';

// Animation control hooks
export {
  useAnimation,
  useStaggeredAnimation,
  useScrollAnimation,
  useHoverAnimation,
  useFocusAnimation,
  useVisibilityAnimation,
  useReducedMotionAnimation
} from './useAnimation';

// Storage management hooks
export {
  useLocalStorage,
  useSessionStorage,
  useStorageAvailable,
  useLocalStorageObject
} from './useLocalStorage';

// Re-export types for convenience
export type {
  ThemeContextValue,
  ThemeMode,
  AnimationControls,
  UseAnimationOptions,
  UseMediaQueryOptions,
  UseLocalStorageOptions
} from '../types';
