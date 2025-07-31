import { useState, useCallback, useRef, useEffect } from 'react';
import type { AnimationControls, UseAnimationOptions } from '../types';

/**
 * Custom hook for managing animation states and controls
 * 
 * Features:
 * - Animation state management
 * - Auto-start functionality
 * - Delay and duration controls
 * - Performance optimized
 * - TypeScript support
 * 
 * @param options - Configuration options for the animation
 * @returns {AnimationControls} Animation control methods and state
 */
export function useAnimation(options: UseAnimationOptions = {}): AnimationControls {
  const {
    autoStart = false,
    duration = 300,
    delay = 0
  } = options;

  // Animation state
  const [isAnimating, setIsAnimating] = useState<boolean>(autoStart);
  
  // Refs for managing timeouts
  const startTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const endTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const mountedRef = useRef<boolean>(false);

  // Cleanup function
  const cleanup = useCallback(() => {
    if (startTimeoutRef.current) {
      clearTimeout(startTimeoutRef.current);
      startTimeoutRef.current = null;
    }
    if (endTimeoutRef.current) {
      clearTimeout(endTimeoutRef.current);
      endTimeoutRef.current = null;
    }
  }, []);

  // Start animation
  const startAnimation = useCallback(() => {
    if (!mountedRef.current) return;
    
    cleanup();
    
    if (delay > 0) {
      startTimeoutRef.current = setTimeout(() => {
        if (mountedRef.current) {
          setIsAnimating(true);
        }
      }, delay);
    } else {
      setIsAnimating(true);
    }
    
    // Auto-stop after duration if specified
    if (duration > 0) {
      endTimeoutRef.current = setTimeout(() => {
        if (mountedRef.current) {
          setIsAnimating(false);
        }
      }, delay + duration);
    }
  }, [delay, duration, cleanup]);

  // Stop animation
  const stopAnimation = useCallback(() => {
    if (!mountedRef.current) return;
    
    cleanup();
    setIsAnimating(false);
  }, [cleanup]);

  // Toggle animation
  const toggleAnimation = useCallback(() => {
    if (isAnimating) {
      stopAnimation();
    } else {
      startAnimation();
    }
  }, [isAnimating, startAnimation, stopAnimation]);

  // Reset animation to initial state
  const reset = useCallback(() => {
    cleanup();
    setIsAnimating(autoStart);
  }, [autoStart, cleanup]);

  // Auto-start effect
  useEffect(() => {
    mountedRef.current = true;
    
    if (autoStart) {
      startAnimation();
    }
    
    return () => {
      mountedRef.current = false;
      cleanup();
    };
  }, [autoStart, startAnimation, cleanup]);

  return {
    isAnimating,
    startAnimation,
    stopAnimation,
    toggleAnimation,
    reset
  };
}

/**
 * Hook for managing staggered animations (multiple elements with delays)
 */
export function useStaggeredAnimation(
  itemCount: number,
  staggerDelay: number = 100,
  options: UseAnimationOptions = {}
) {
  const [animatedIndices, setAnimatedIndices] = useState<Set<number>>(new Set());
  const animation = useAnimation(options);
  
  const startStaggeredAnimation = useCallback(() => {
    setAnimatedIndices(new Set());
    
    for (let i = 0; i < itemCount; i++) {
      setTimeout(() => {
        setAnimatedIndices(prev => new Set([...prev, i]));
      }, i * staggerDelay);
    }
  }, [itemCount, staggerDelay]);
  
  const stopStaggeredAnimation = useCallback(() => {
    setAnimatedIndices(new Set());
  }, []);
  
  const isItemAnimated = useCallback((index: number): boolean => {
    return animatedIndices.has(index);
  }, [animatedIndices]);
  
  return {
    ...animation,
    startStaggeredAnimation,
    stopStaggeredAnimation,
    isItemAnimated,
    animatedIndices: Array.from(animatedIndices)
  };
}

/**
 * Hook for managing scroll-triggered animations
 */
export function useScrollAnimation(
  threshold: number = 0.1,
  options: UseAnimationOptions = {}
) {
  const [elementRef, setElementRef] = useState<HTMLElement | null>(null);
  const animation = useAnimation({ ...options, autoStart: false });
  
  // Ref callback to set the element
  const ref = useCallback((node: HTMLElement | null) => {
    setElementRef(node);
  }, []);
  
  useEffect(() => {
    if (!elementRef) return;
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animation.startAnimation();
        } else {
          animation.stopAnimation();
        }
      },
      { threshold }
    );
    
    observer.observe(elementRef);
    
    return () => {
      observer.disconnect();
    };
  }, [elementRef, threshold, animation]);
  
  return {
    ...animation,
    ref
  };
}

/**
 * Hook for managing hover animations
 */
export function useHoverAnimation(options: UseAnimationOptions = {}) {
  const animation = useAnimation({ ...options, autoStart: false });
  
  const handleMouseEnter = useCallback(() => {
    animation.startAnimation();
  }, [animation]);
  
  const handleMouseLeave = useCallback(() => {
    animation.stopAnimation();
  }, [animation]);
  
  return {
    ...animation,
    handleMouseEnter,
    handleMouseLeave,
    hoverProps: {
      onMouseEnter: handleMouseEnter,
      onMouseLeave: handleMouseLeave
    }
  };
}

/**
 * Hook for managing focus animations
 */
export function useFocusAnimation(options: UseAnimationOptions = {}) {
  const animation = useAnimation({ ...options, autoStart: false });
  
  const handleFocus = useCallback(() => {
    animation.startAnimation();
  }, [animation]);
  
  const handleBlur = useCallback(() => {
    animation.stopAnimation();
  }, [animation]);
  
  return {
    ...animation,
    handleFocus,
    handleBlur,
    focusProps: {
      onFocus: handleFocus,
      onBlur: handleBlur
    }
  };
}

/**
 * Hook for managing page visibility animations
 * Useful for pausing animations when tab is not visible
 */
export function useVisibilityAnimation(options: UseAnimationOptions = {}) {
  const animation = useAnimation(options);
  const [isVisible, setIsVisible] = useState<boolean>(true);
  
  useEffect(() => {
    const handleVisibilityChange = () => {
      const visible = !document.hidden;
      setIsVisible(visible);
      
      if (visible) {
        animation.startAnimation();
      } else {
        animation.stopAnimation();
      }
    };
    
    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [animation]);
  
  return {
    ...animation,
    isVisible
  };
}

/**
 * Hook for managing reduced motion preferences
 */
export function useReducedMotionAnimation(options: UseAnimationOptions = {}) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);
  
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    } else {
      mediaQuery.addListener(handleChange);
      return () => mediaQuery.removeListener(handleChange);
    }
  }, []);
  
  const animation = useAnimation({
    ...options,
    duration: prefersReducedMotion ? 0 : options.duration,
    delay: prefersReducedMotion ? 0 : options.delay
  });
  
  return {
    ...animation,
    prefersReducedMotion
  };
}
