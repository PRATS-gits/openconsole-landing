// Performance monitoring script for Web Vitals and Core Performance Metrics
// This script can be included in the main layout for production monitoring

import { vitalsMonitor, performanceMonitor } from './performance';

declare global {
  interface Window {
    webVitals?: {
      CLS: number;
      LCP: number;
      FID: number;
    };
  }
}

/**
 * Initialize performance monitoring
 */
export function initPerformanceMonitoring(): void {
  if (typeof window === 'undefined') return;

  // Initialize Web Vitals object
  window.webVitals = {
    CLS: 0,
    LCP: 0,
    FID: 0
  };

  // Monitor Cumulative Layout Shift
  vitalsMonitor.observeCLS((value) => {
    window.webVitals!.CLS = value;
    console.log('CLS:', value);
  });

  // Monitor Largest Contentful Paint
  vitalsMonitor.observeLCP((value) => {
    window.webVitals!.LCP = value;
    console.log('LCP:', value);
  });

  // Monitor First Input Delay
  vitalsMonitor.observeFID((value) => {
    window.webVitals!.FID = value;
    console.log('FID:', value);
  });

  // Log performance metrics after page load
  window.addEventListener('load', () => {
    setTimeout(() => {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      
      console.log('Performance Metrics:', {
        'DOM Content Loaded': navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart,
        'Load Complete': navigation.loadEventEnd - navigation.loadEventStart,
        'First Paint': performance.getEntriesByName('first-paint')[0]?.startTime || 'N/A',
        'First Contentful Paint': performance.getEntriesByName('first-contentful-paint')[0]?.startTime || 'N/A',
        'Time to Interactive': navigation.loadEventEnd - navigation.fetchStart,
        'Total Page Load Time': navigation.loadEventEnd - navigation.fetchStart
      });
    }, 1000);
  });
}

/**
 * Report performance metrics to analytics (placeholder)
 */
export function reportWebVitals(): void {
  if (typeof window === 'undefined' || !window.webVitals) return;

  // In a real application, you would send these metrics to your analytics service
  const metrics = {
    CLS: window.webVitals.CLS,
    LCP: window.webVitals.LCP,
    FID: window.webVitals.FID,
    timestamp: Date.now(),
    userAgent: navigator.userAgent,
    url: window.location.href
  };

  console.log('Web Vitals Report:', metrics);
  
  // Example: Send to Google Analytics 4
  // gtag('event', 'web_vitals', metrics);
  
  // Example: Send to custom analytics endpoint
  // fetch('/api/analytics/web-vitals', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(metrics)
  // });
}

// Auto-initialize in browser environment
if (typeof window !== 'undefined') {
  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPerformanceMonitoring);
  } else {
    initPerformanceMonitoring();
  }

  // Report metrics before page unload
  window.addEventListener('beforeunload', reportWebVitals);
}
