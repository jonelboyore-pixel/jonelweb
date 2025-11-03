import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'site-theme';

export default function useDarkMode() {
  const getInitial = () => {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      if (v) return v === 'dark';
    } catch (e) {
      // ignore
    }
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  };

  const [isDark, setIsDark] = useState(getInitial);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add('dark'); else root.classList.remove('dark');
    try { localStorage.setItem(STORAGE_KEY, isDark ? 'dark' : 'light'); } catch (e) {}
  }, [isDark]);

  const toggle = useCallback(() => setIsDark(d => !d), []);

  return [isDark, toggle];
}
