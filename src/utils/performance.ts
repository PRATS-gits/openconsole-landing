// Performance optimization utilities for OpenConsole Astro Site
// Implements enterprise-grade performance patterns

/**
 * Lazy load component with dynamic import
 * @param componentPath - Path to the component to lazy load
 * @returns Promise-based component loader
 */
export const lazyLoadComponent = (componentPath: string) => {
  return () => import(componentPath);
};

/**
 * Preload image for faster loading
 * @param src - Image source URL
 * @returns Promise that resolves when image is loaded
 */
export const preloadImage = (src: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = reject;
    img.src = src;
  });
};

/**
 * Preload multiple images
 * @param sources - Array of image source URLs
 * @returns Promise that resolves when all images are loaded
 */
export const preloadImages = async (sources: string[]): Promise<void[]> => {
  return Promise.all(sources.map(src => preloadImage(src)));
};

/**
 * Debounce function calls to improve performance
 * @param func - Function to debounce
 * @param wait - Wait time in milliseconds
 * @returns Debounced function
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(null, args), wait);
  };
};

/**
 * Throttle function calls to limit execution frequency
 * @param func - Function to throttle
 * @param limit - Time limit in milliseconds
 * @returns Throttled function
 */
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func.apply(null, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

/**
 * Intersection Observer for lazy loading elements
 * @param callback - Callback function when element intersects
 * @param options - Intersection observer options
 * @returns Intersection observer instance
 */
export const createIntersectionObserver = (
  callback: IntersectionObserverCallback,
  options?: IntersectionObserverInit
): IntersectionObserver => {
  const defaultOptions: IntersectionObserverInit = {
    root: null,
    rootMargin: '50px',
    threshold: 0.1,
    ...options
  };

  return new IntersectionObserver(callback, defaultOptions);
};

/**
 * Lazy load images using Intersection Observer
 * @param imageSelector - CSS selector for images to lazy load
 */
export const setupLazyImages = (imageSelector: string = 'img[data-src]'): void => {
  if (typeof window === 'undefined') return;

  const imageObserver = createIntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target as HTMLImageElement;
        const src = img.getAttribute('data-src');
        
        if (src) {
          img.src = src;
          img.removeAttribute('data-src');
          img.classList.add('lazy-loaded');
          observer.unobserve(img);
        }
      }
    });
  });

  document.querySelectorAll(imageSelector).forEach(img => {
    imageObserver.observe(img);
  });
};

/**
 * Performance monitoring utilities
 */
export const performanceMonitor = {
  /**
   * Measure function execution time
   * @param name - Performance mark name
   * @param fn - Function to measure
   */
  measure: <T extends (...args: any[]) => any>(name: string, fn: T) => {
    return (...args: Parameters<T>): ReturnType<T> => {
      const startMark = `${name}-start`;
      const endMark = `${name}-end`;
      
      performance.mark(startMark);
      const result = fn(...args);
      performance.mark(endMark);
      
      performance.measure(name, startMark, endMark);
      
      return result;
    };
  },

  /**
   * Get performance metrics
   * @param name - Performance measure name
   */
  getMetrics: (name: string) => {
    const measures = performance.getEntriesByName(name, 'measure');
    return measures.map(measure => ({
      name: measure.name,
      duration: measure.duration,
      startTime: measure.startTime
    }));
  },

  /**
   * Clear performance marks and measures
   * @param name - Optional name to clear specific entries
   */
  clear: (name?: string) => {
    if (name) {
      performance.clearMarks(name);
      performance.clearMeasures(name);
    } else {
      performance.clearMarks();
      performance.clearMeasures();
    }
  }
};

/**
 * Resource hints for critical resources
 * @param href - Resource URL
 * @param as - Resource type
 * @param type - MIME type (optional)
 */
export const preloadResource = (
  href: string, 
  as: 'script' | 'style' | 'font' | 'image' | 'document',
  type?: string
): void => {
  if (typeof document === 'undefined') return;

  const link = document.createElement('link');
  link.rel = 'preload';
  link.href = href;
  link.as = as;
  
  if (type) {
    link.type = type;
  }
  
  if (as === 'font') {
    link.crossOrigin = 'anonymous';
  }
  
  document.head.appendChild(link);
};

/**
 * Prefetch resources for next page navigation
 * @param href - Resource URL to prefetch
 */
export const prefetchResource = (href: string): void => {
  if (typeof document === 'undefined') return;

  const link = document.createElement('link');
  link.rel = 'prefetch';
  link.href = href;
  
  document.head.appendChild(link);
};

/**
 * Critical resource loading with fallback
 * @param primarySrc - Primary resource URL
 * @param fallbackSrc - Fallback resource URL
 * @param timeout - Timeout in milliseconds
 */
export const loadWithFallback = async (
  primarySrc: string,
  fallbackSrc: string,
  timeout: number = 5000
): Promise<string> => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    await fetch(primarySrc, { signal: controller.signal });
    clearTimeout(timeoutId);
    return primarySrc;
  } catch (error) {
    clearTimeout(timeoutId);
    console.warn(`Failed to load primary resource: ${primarySrc}, using fallback: ${fallbackSrc}`);
    return fallbackSrc;
  }
};

/**
 * Batch DOM operations for better performance
 * @param operations - Array of DOM operations
 */
export const batchDOMOperations = (operations: (() => void)[]): void => {
  requestAnimationFrame(() => {
    operations.forEach(operation => operation());
  });
};

/**
 * Memory-efficient event listener management
 */
export class EventManager {
  private listeners: Map<string, Set<{ element: Element; handler: EventListener; options?: AddEventListenerOptions }>> = new Map();

  /**
   * Add event listener with automatic cleanup tracking
   */
  addEventListener(
    element: Element,
    type: string,
    handler: EventListener,
    options?: AddEventListenerOptions
  ): void {
    element.addEventListener(type, handler, options);
    
    if (!this.listeners.has(type)) {
      this.listeners.set(type, new Set());
    }
    
    this.listeners.get(type)!.add({ element, handler, options });
  }

  /**
   * Remove specific event listener
   */
  removeEventListener(
    element: Element,
    type: string,
    handler: EventListener,
    options?: EventListenerOptions
  ): void {
    element.removeEventListener(type, handler, options);
    
    const listeners = this.listeners.get(type);
    if (listeners) {
      listeners.forEach(listener => {
        if (listener.element === element && listener.handler === handler) {
          listeners.delete(listener);
        }
      });
    }
  }

  /**
   * Clean up all event listeners
   */
  cleanup(): void {
    this.listeners.forEach((listeners, type) => {
      listeners.forEach(({ element, handler, options }) => {
        element.removeEventListener(type, handler, options);
      });
    });
    this.listeners.clear();
  }
}

/**
 * Service Worker registration utility
 * @param scriptURL - Service worker script URL
 * @param options - Registration options
 */
export const registerServiceWorker = async (
  scriptURL: string,
  options?: RegistrationOptions
): Promise<ServiceWorkerRegistration | null> => {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
    console.warn('Service Workers not supported');
    return null;
  }

  try {
    const registration = await navigator.serviceWorker.register(scriptURL, options);
    console.log('Service Worker registered successfully:', registration);
    return registration;
  } catch (error) {
    console.error('Service Worker registration failed:', error);
    return null;
  }
};

/**
 * Web Vitals monitoring (basic implementation)
 */
export const vitalsMonitor = {
  /**
   * Monitor Cumulative Layout Shift
   */
  observeCLS: (callback: (value: number) => void): PerformanceObserver | null => {
    if (typeof PerformanceObserver === 'undefined') return null;

    let clsValue = 0;
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const layoutShiftEntry = entry as any;
        if (!layoutShiftEntry.hadRecentInput) {
          clsValue += layoutShiftEntry.value;
          callback(clsValue);
        }
      }
    });

    observer.observe({ entryTypes: ['layout-shift'] });
    return observer;
  },

  /**
   * Monitor Largest Contentful Paint
   */
  observeLCP: (callback: (value: number) => void): PerformanceObserver | null => {
    if (typeof PerformanceObserver === 'undefined') return null;

    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];
      callback(lastEntry.startTime);
    });

    observer.observe({ entryTypes: ['largest-contentful-paint'] });
    return observer;
  },

  /**
   * Monitor First Input Delay
   */
  observeFID: (callback: (value: number) => void): PerformanceObserver | null => {
    if (typeof PerformanceObserver === 'undefined') return null;

    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const firstInputEntry = entry as any;
        callback(firstInputEntry.processingStart - entry.startTime);
      }
    });

    observer.observe({ entryTypes: ['first-input'] });
    return observer;
  }
};

export default {
  lazyLoadComponent,
  preloadImage,
  preloadImages,
  debounce,
  throttle,
  createIntersectionObserver,
  setupLazyImages,
  performanceMonitor,
  preloadResource,
  prefetchResource,
  loadWithFallback,
  batchDOMOperations,
  EventManager,
  registerServiceWorker,
  vitalsMonitor
};
