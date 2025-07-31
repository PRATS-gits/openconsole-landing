import { useState, useEffect, useCallback, useRef } from 'react';
import type { UseLocalStorageOptions } from '../types';

/**
 * Custom hook for managing localStorage with React state
 * 
 * Features:
 * - Type-safe localStorage operations
 * - SSR compatibility
 * - Error handling
 * - Custom serialization
 * - Real-time sync across tabs
 * - Performance optimized
 * 
 * @param key - The localStorage key
 * @param options - Configuration options
 * @returns [value, setValue, removeValue] - State and control functions
 */
export function useLocalStorage<T>(
  key: string,
  options: UseLocalStorageOptions<T>
): [T, (value: T | ((prev: T) => T)) => void, () => void] {
  const {
    defaultValue,
    serialize = JSON.stringify,
    deserialize = JSON.parse
  } = options;

  // Track if component is mounted
  const mountedRef = useRef<boolean>(false);
  
  // Initialize state with default value
  const [storedValue, setStoredValue] = useState<T>(defaultValue);

  // Read value from localStorage
  const readValue = useCallback((): T => {
    if (typeof window === 'undefined') {
      return defaultValue;
    }

    try {
      const item = window.localStorage.getItem(key);
      if (item === null) {
        return defaultValue;
      }
      return deserialize(item);
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return defaultValue;
    }
  }, [key, defaultValue, deserialize]);

  // Initialize state from localStorage
  useEffect(() => {
    mountedRef.current = true;
    const value = readValue();
    setStoredValue(value);
    
    return () => {
      mountedRef.current = false;
    };
  }, [readValue]);

  // Update localStorage and state
  const setValue = useCallback((value: T | ((prev: T) => T)) => {
    if (!mountedRef.current) return;

    try {
      // Handle function updates
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      
      // Update state
      setStoredValue(valueToStore);
      
      // Update localStorage
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, serialize(valueToStore));
        
        // Dispatch custom event for cross-tab sync
        window.dispatchEvent(new CustomEvent('localStorage-change', {
          detail: { key, value: valueToStore }
        }));
      }
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, serialize, storedValue]);

  // Remove value from localStorage
  const removeValue = useCallback(() => {
    if (!mountedRef.current) return;

    try {
      setStoredValue(defaultValue);
      
      if (typeof window !== 'undefined') {
        window.localStorage.removeItem(key);
        
        // Dispatch custom event for cross-tab sync
        window.dispatchEvent(new CustomEvent('localStorage-change', {
          detail: { key, value: undefined }
        }));
      }
    } catch (error) {
      console.error(`Error removing localStorage key "${key}":`, error);
    }
  }, [key, defaultValue]);

  // Listen for storage changes (cross-tab sync)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Handle standard storage events (different tabs)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key && e.newValue !== null && mountedRef.current) {
        try {
          const newValue = deserialize(e.newValue);
          setStoredValue(newValue);
        } catch (error) {
          console.warn(`Error deserializing localStorage value for key "${key}":`, error);
        }
      }
    };

    // Handle custom storage events (same tab)
    const handleCustomStorageChange = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail?.key === key && mountedRef.current) {
        if (customEvent.detail.value === undefined) {
          setStoredValue(defaultValue);
        } else {
          setStoredValue(customEvent.detail.value);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('localStorage-change', handleCustomStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('localStorage-change', handleCustomStorageChange);
    };
  }, [key, defaultValue, deserialize]);

  return [storedValue, setValue, removeValue];
}

/**
 * Hook for managing sessionStorage (similar to localStorage but session-scoped)
 */
export function useSessionStorage<T>(
  key: string,
  options: UseLocalStorageOptions<T>
): [T, (value: T | ((prev: T) => T)) => void, () => void] {
  const {
    defaultValue,
    serialize = JSON.stringify,
    deserialize = JSON.parse
  } = options;

  const mountedRef = useRef<boolean>(false);
  const [storedValue, setStoredValue] = useState<T>(defaultValue);

  const readValue = useCallback((): T => {
    if (typeof window === 'undefined') {
      return defaultValue;
    }

    try {
      const item = window.sessionStorage.getItem(key);
      if (item === null) {
        return defaultValue;
      }
      return deserialize(item);
    } catch (error) {
      console.warn(`Error reading sessionStorage key "${key}":`, error);
      return defaultValue;
    }
  }, [key, defaultValue, deserialize]);

  useEffect(() => {
    mountedRef.current = true;
    const value = readValue();
    setStoredValue(value);
    
    return () => {
      mountedRef.current = false;
    };
  }, [readValue]);

  const setValue = useCallback((value: T | ((prev: T) => T)) => {
    if (!mountedRef.current) return;

    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      
      if (typeof window !== 'undefined') {
        window.sessionStorage.setItem(key, serialize(valueToStore));
      }
    } catch (error) {
      console.error(`Error setting sessionStorage key "${key}":`, error);
    }
  }, [key, serialize, storedValue]);

  const removeValue = useCallback(() => {
    if (!mountedRef.current) return;

    try {
      setStoredValue(defaultValue);
      
      if (typeof window !== 'undefined') {
        window.sessionStorage.removeItem(key);
      }
    } catch (error) {
      console.error(`Error removing sessionStorage key "${key}":`, error);
    }
  }, [key, defaultValue]);

  return [storedValue, setValue, removeValue];
}

/**
 * Hook for checking localStorage availability
 */
export function useStorageAvailable(): {
  localStorage: boolean;
  sessionStorage: boolean;
} {
  const [availability, setAvailability] = useState({
    localStorage: false,
    sessionStorage: false
  });

  useEffect(() => {
    const checkStorage = (type: 'localStorage' | 'sessionStorage'): boolean => {
      try {
        if (typeof window === 'undefined') return false;
        
        const storage = window[type];
        const testKey = '__storage_test__';
        storage.setItem(testKey, 'test');
        storage.removeItem(testKey);
        return true;
      } catch {
        return false;
      }
    };

    setAvailability({
      localStorage: checkStorage('localStorage'),
      sessionStorage: checkStorage('sessionStorage')
    });
  }, []);

  return availability;
}

/**
 * Hook for managing multiple localStorage keys as a single object
 */
export function useLocalStorageObject<T extends Record<string, any>>(
  keyPrefix: string,
  defaultValue: T
): [T, (updates: Partial<T>) => void, () => void] {
  const [state, setState] = useState<T>(defaultValue);

  // Read all values on mount
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const newState: T = { ...defaultValue };
    
    Object.keys(defaultValue).forEach(key => {
      try {
        const storageKey = `${keyPrefix}.${key}`;
        const item = localStorage.getItem(storageKey);
        if (item !== null) {
          newState[key as keyof T] = JSON.parse(item);
        }
      } catch (error) {
        console.warn(`Error reading localStorage key "${keyPrefix}.${key}":`, error);
      }
    });

    setState(newState);
  }, [keyPrefix, defaultValue]);

  // Update multiple values
  const updateValues = useCallback((updates: Partial<T>) => {
    setState(prev => {
      const newState = { ...prev, ...updates };
      
      // Update localStorage for each changed key
      Object.entries(updates).forEach(([key, value]) => {
        try {
          const storageKey = `${keyPrefix}.${key}`;
          localStorage.setItem(storageKey, JSON.stringify(value));
        } catch (error) {
          console.error(`Error setting localStorage key "${keyPrefix}.${key}":`, error);
        }
      });
      
      return newState;
    });
  }, [keyPrefix]);

  // Clear all values
  const clearAll = useCallback(() => {
    setState(defaultValue);
    
    Object.keys(defaultValue).forEach(key => {
      try {
        const storageKey = `${keyPrefix}.${key}`;
        localStorage.removeItem(storageKey);
      } catch (error) {
        console.error(`Error removing localStorage key "${keyPrefix}.${key}":`, error);
      }
    });
  }, [keyPrefix, defaultValue]);

  return [state, updateValues, clearAll];
}
