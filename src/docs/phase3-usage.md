# Phase 3: Context & State Management - Usage Guide

This guide demonstrates how to use the new context and state management features implemented in Phase 3.

## 🎨 Theme Context Usage

### Basic Theme Provider Setup

```tsx
// In your main layout or App component
import { ThemeProvider } from '@/context/ThemeContext';

function App() {
  return (
    <ThemeProvider 
      defaultTheme="system"
      storageKey="openconsole-theme"
      enableSystem={true}
    >
      <YourAppContent />
    </ThemeProvider>
  );
}
```

### Using the Theme Hook

```tsx
import { useTheme } from '@/hooks';

function MyComponent() {
  const { theme, resolvedTheme, toggleTheme, setTheme } = useTheme();
  
  return (
    <div>
      <p>Current theme: {theme}</p>
      <p>Resolved theme: {resolvedTheme}</p>
      <button onClick={toggleTheme}>Toggle Theme</button>
      <button onClick={() => setTheme('dark')}>Set Dark</button>
    </div>
  );
}
```

### Theme-aware Components

```tsx
import { useResolvedTheme, useIsTheme } from '@/hooks';

function ThemeAwareComponent() {
  const resolvedTheme = useResolvedTheme();
  const isDark = useIsTheme('dark');
  
  return (
    <div className={`theme-${resolvedTheme} ${isDark ? 'dark-specific' : ''}`}>
      Content adapts to theme
    </div>
  );
}
```

## 📱 Responsive Design Hooks

### Media Query Hook

```tsx
import { useMediaQuery } from '@/hooks';

function ResponsiveComponent() {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  
  return (
    <div>
      {isMobile && <MobileLayout />}
      {isDesktop && <DesktopLayout />}
      <AnimatedElement disabled={prefersReducedMotion} />
    </div>
  );
}
```

### Breakpoints Hook

```tsx
import { useBreakpoints } from '@/hooks';

function BreakpointComponent() {
  const { 
    isMobile, 
    isTablet, 
    isDesktop, 
    current,
    isAtLeast,
    isTouchDevice 
  } = useBreakpoints();
  
  return (
    <div>
      <p>Current: {current}</p>
      <p>Mobile: {isMobile}</p>
      <p>At least MD: {isAtLeast('md')}</p>
      <p>Touch: {isTouchDevice}</p>
    </div>
  );
}
```

## 🎬 Animation Hooks

### Basic Animation Control

```tsx
import { useAnimation } from '@/hooks';

function AnimatedComponent() {
  const { 
    isAnimating, 
    startAnimation, 
    stopAnimation, 
    toggleAnimation 
  } = useAnimation({
    duration: 1000,
    delay: 200
  });
  
  return (
    <div>
      <div 
        className={`transition-transform ${isAnimating ? 'scale-110' : 'scale-100'}`}
      >
        Animated Element
      </div>
      <button onClick={toggleAnimation}>
        {isAnimating ? 'Stop' : 'Start'} Animation
      </button>
    </div>
  );
}
```

### Staggered Animations

```tsx
import { useStaggeredAnimation } from '@/hooks';

function StaggeredList({ items }) {
  const { 
    startStaggeredAnimation, 
    isItemAnimated 
  } = useStaggeredAnimation(items.length, 100);
  
  useEffect(() => {
    startStaggeredAnimation();
  }, [startStaggeredAnimation]);
  
  return (
    <div>
      {items.map((item, index) => (
        <div 
          key={item.id}
          className={`transition-opacity ${
            isItemAnimated(index) ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}
```

### Scroll Triggered Animation

```tsx
import { useScrollAnimation } from '@/hooks';

function ScrollAnimatedComponent() {
  const { isAnimating, ref } = useScrollAnimation(0.2);
  
  return (
    <div 
      ref={ref}
      className={`transition-transform duration-500 ${
        isAnimating ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}
    >
      Animates when scrolled into view
    </div>
  );
}
```

### Hover Animation

```tsx
import { useHoverAnimation } from '@/hooks';

function HoverComponent() {
  const { isAnimating, hoverProps } = useHoverAnimation();
  
  return (
    <div 
      {...hoverProps}
      className={`transition-transform ${isAnimating ? 'scale-105' : 'scale-100'}`}
    >
      Hover me!
    </div>
  );
}
```

## 💾 Storage Hooks

### localStorage Hook

```tsx
import { useLocalStorage } from '@/hooks';

function SettingsComponent() {
  const [settings, setSettings, clearSettings] = useLocalStorage('user-settings', {
    defaultValue: { notifications: true, theme: 'system' },
    serialize: JSON.stringify,
    deserialize: JSON.parse
  });
  
  const updateNotifications = (enabled: boolean) => {
    setSettings(prev => ({ ...prev, notifications: enabled }));
  };
  
  return (
    <div>
      <label>
        <input 
          type="checkbox" 
          checked={settings.notifications}
          onChange={(e) => updateNotifications(e.target.checked)}
        />
        Enable Notifications
      </label>
      <button onClick={clearSettings}>Reset Settings</button>
    </div>
  );
}
```

### sessionStorage Hook

```tsx
import { useSessionStorage } from '@/hooks';

function SessionComponent() {
  const [sessionData, setSessionData] = useSessionStorage('session-data', {
    defaultValue: { visitCount: 0 }
  });
  
  const incrementVisits = () => {
    setSessionData(prev => ({ 
      ...prev, 
      visitCount: prev.visitCount + 1 
    }));
  };
  
  return (
    <div>
      <p>Visits this session: {sessionData.visitCount}</p>
      <button onClick={incrementVisits}>Increment</button>
    </div>
  );
}
```

## 🔧 Advanced Usage

### Combining Multiple Hooks

```tsx
import { 
  useTheme, 
  useBreakpoints, 
  useAnimation, 
  useLocalStorage 
} from '@/hooks';

function AdvancedComponent() {
  const { resolvedTheme } = useTheme();
  const { isMobile, prefersReducedMotion } = useBreakpoints();
  const { isAnimating, startAnimation } = useAnimation({
    duration: prefersReducedMotion ? 0 : 300
  });
  const [preferences] = useLocalStorage('preferences', {
    defaultValue: { animationsEnabled: true }
  });
  
  const shouldAnimate = preferences.animationsEnabled && !prefersReducedMotion;
  
  return (
    <div className={`theme-${resolvedTheme} ${isMobile ? 'mobile' : 'desktop'}`}>
      <button 
        onClick={() => shouldAnimate && startAnimation()}
        disabled={!shouldAnimate}
      >
        Animate (if enabled)
      </button>
    </div>
  );
}
```

### Theme Provider with Astro

```astro
---
// Layout.astro
import { ThemeProvider } from '@/context/ThemeContext';
---

<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>{title}</title>
</head>
<body>
  <ThemeProvider client:load>
    <Navigation client:load />
    <main>
      <slot />
    </main>
  </ThemeProvider>
</body>
</html>
```

## 🎯 Best Practices

### 1. Theme Context

- Always wrap your app with `ThemeProvider` at the root level
- Use `useResolvedTheme` for styling decisions
- Prefer `useIsTheme` for simple theme checks
- Enable system theme detection for better UX

### 2. Media Queries

- Use semantic breakpoint names (`isMobile`, `isDesktop`)
- Respect user preferences (`prefersReducedMotion`)
- Combine with other hooks for responsive behavior
- Cache expensive queries with proper dependencies

### 3. Animations

- Always respect `prefersReducedMotion`
- Use appropriate durations (200-300ms for micro-interactions)
- Cleanup animations on component unmount
- Consider performance for complex animations

### 4. Storage

- Provide sensible default values
- Handle storage errors gracefully
- Use appropriate storage type (local vs session)
- Consider data synchronization across tabs

### 5. Performance

- Minimize hook dependencies
- Use `useCallback` for expensive operations
- Debounce frequent updates (resize, scroll)
- Consider lazy loading for complex state

## 🐛 Troubleshooting

### Theme Not Persisting
```tsx
// Ensure storage key is consistent
<ThemeProvider storageKey="openconsole-theme" />
```

### SSR Hydration Issues
```tsx
// Theme context handles SSR automatically
// Always use client:load for theme-dependent components
<ThemeToggle client:load />
```

### Animation Performance
```tsx
// Use transform/opacity for better performance
const { isAnimating } = useAnimation();
<div className={`transform transition-transform ${
  isAnimating ? 'scale-105' : 'scale-100'
}`} />
```

### Storage Sync Issues
```tsx
// Hooks automatically sync across tabs
// Listen for custom events if needed
useEffect(() => {
  const handler = (e) => console.log('Storage changed:', e.detail);
  window.addEventListener('localStorage-change', handler);
  return () => window.removeEventListener('localStorage-change', handler);
}, []);
```

This completes the Phase 3 implementation with comprehensive context and state management features!
