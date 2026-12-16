import { useCallback, useEffect, useState } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';

const STORAGE_KEY = 'color-scheme';

function getSystemScheme() {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
}

function readStoredPreference() {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === 'light' || val === 'dark' ? val : 'system';
  } catch {
    return 'system';
  }
}

function syncDomScheme(pref) {
  const resolved = pref === 'system' ? getSystemScheme() : pref;
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute('content', pref === 'system' ? 'light dark' : pref);
  }
  document.documentElement.dataset.theme = resolved;
  return resolved;
}

export default function ThemeProvider({ children }) {
  const [preference, setPreference] = useState(readStoredPreference);
  const [theme, setTheme] = useState(() =>
    preference === 'system' ? getSystemScheme() : preference,
  );

  useEffect(() => {
    setTheme(syncDomScheme(preference));
  }, [preference]);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    const handleSystemChange = () => {
      if (readStoredPreference() === 'system') {
        setTheme(syncDomScheme('system'));
      }
    };
    mq?.addEventListener?.('change', handleSystemChange);

    const handleStorage = (e) => {
      if (e.key === STORAGE_KEY || e.key === null) {
        const nextPref = readStoredPreference();
        setPreference(nextPref);
      }
    };
    window.addEventListener('storage', handleStorage);

    return () => {
      mq?.removeEventListener?.('change', handleSystemChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    const currentRendered = preference === 'system' ? getSystemScheme() : preference;
    const target = currentRendered === 'dark' ? 'light' : 'dark';
    const systemNow = getSystemScheme();

    if (target === systemNow) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // ignore storage errors
      }
      setPreference('system');
    } else {
      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // ignore storage errors
      }
      setPreference(target);
    }
  }, [preference]);

  return (
    <ThemeContext.Provider value={{ theme, preference, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
