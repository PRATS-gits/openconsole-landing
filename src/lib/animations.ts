// Utility functions for animation, formatting, and common operations
// Follows NextJS patterns for reusable helper functions

import type { AnimationConfig, StatusVariant } from '../types/data';

/**
 * Creates CSS animation delay string
 * @param delay - Delay in milliseconds
 * @returns CSS animation-delay value
 */
export function getAnimationDelay(delay: number): string {
  return `${delay}ms`;
}

/**
 * Creates CSS transition duration string
 * @param duration - Duration in milliseconds
 * @returns CSS transition-duration value
 */
export function getTransitionDuration(duration: number): string {
  return `${duration}ms`;
}

/**
 * Generates staggered animation delays for lists
 * @param index - Item index in list
 * @param baseDelay - Base delay in milliseconds
 * @param increment - Delay increment per item
 * @returns CSS animation-delay value
 */
export function getStaggeredDelay(
  index: number, 
  baseDelay: number = 200, 
  increment: number = 100
): string {
  return `${baseDelay + (index * increment)}ms`;
}

/**
 * Creates animation configuration object
 * @param duration - Animation duration in milliseconds
 * @param delay - Animation delay in milliseconds  
 * @param easing - CSS easing function
 * @returns Animation configuration
 */
export function createAnimationConfig(
  duration: number,
  delay: number = 0,
  easing: string = "ease-out"
): AnimationConfig {
  return {
    duration,
    delay,
    easing
  };
}

/**
 * Formats numbers with appropriate suffixes (K, M, B)
 * @param num - Number to format
 * @returns Formatted number string
 */
export function formatNumber(num: number): string {
  if (num >= 1000000000) {
    return (num / 1000000000).toFixed(1) + 'B';
  }
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

/**
 * Generates CSS gradient classes from gradient definition
 * @param gradient - Gradient definition (e.g., "from-blue-500 to-purple-500")
 * @returns CSS class string
 */
export function getGradientClass(gradient: string): string {
  return `bg-gradient-to-r ${gradient}`;
}

/**
 * Gets status variant color classes
 * @param status - Status variant
 * @returns CSS color classes
 */
export function getStatusColor(status: StatusVariant): string {
  const statusColors = {
    'active': 'text-green-400 bg-green-400/10 border-green-400/20',
    'coming-soon': 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
    'beta': 'text-purple-400 bg-purple-400/10 border-purple-400/20',
    'deprecated': 'text-red-400 bg-red-400/10 border-red-400/20'
  };
  
  return statusColors[status] || statusColors.active;
}

/**
 * Generates unique ID for components
 * @param prefix - Optional prefix for the ID
 * @returns Unique ID string
 */
export function generateId(prefix: string = 'component'): string {
  return `${prefix}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Debounce function for performance optimization
 * @param func - Function to debounce
 * @param wait - Wait time in milliseconds
 * @returns Debounced function
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

/**
 * Throttle function for performance optimization
 * @param func - Function to throttle
 * @param limit - Limit time in milliseconds
 * @returns Throttled function
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

/**
 * Checks if an element is in viewport
 * @param element - HTML element to check
 * @param threshold - Visibility threshold (0-1)
 * @returns Boolean indicating if element is visible
 */
export function isInViewport(element: Element, threshold: number = 0.1): boolean {
  const rect = element.getBoundingClientRect();
  const windowHeight = window.innerHeight || document.documentElement.clientHeight;
  const windowWidth = window.innerWidth || document.documentElement.clientWidth;
  
  const vertInView = (rect.top <= windowHeight) && ((rect.top + rect.height) >= 0);
  const horInView = (rect.left <= windowWidth) && ((rect.left + rect.width) >= 0);
  
  return vertInView && horInView;
}

/**
 * Smooth scroll to element
 * @param elementId - ID of target element
 * @param offset - Offset from top in pixels
 */
export function scrollToElement(elementId: string, offset: number = 0): void {
  const element = document.getElementById(elementId);
  if (element) {
    const targetPosition = element.offsetTop - offset;
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  }
}

/**
 * Copy text to clipboard
 * @param text - Text to copy
 * @returns Promise indicating success
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    // Fallback for older browsers
    const textArea = document.createElement('textarea');
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      document.body.removeChild(textArea);
      return true;
    } catch (fallbackErr) {
      document.body.removeChild(textArea);
      return false;
    }
  }
}

/**
 * Validates email format
 * @param email - Email string to validate
 * @returns Boolean indicating if email is valid
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Truncates text to specified length
 * @param text - Text to truncate
 * @param maxLength - Maximum length
 * @param suffix - Suffix to add when truncated
 * @returns Truncated text
 */
export function truncateText(text: string, maxLength: number, suffix: string = '...'): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength - suffix.length) + suffix;
}
