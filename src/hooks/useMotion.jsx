import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';

const STORAGE_KEY = 'mariokart-motion-preferences-v1';

const MotionContext = createContext({
  enabled: true,
  particles: true,
  setEnabled: () => {},
  setParticles: () => {},
});

function loadPrefs() {
  try {
    return { enabled: true, particles: true, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') };
  } catch {
    return { enabled: true, particles: true };
  }
}

function savePrefs(prefs) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs)); } catch {}
}

export function MotionProvider({ children }) {
  const [prefs, setPrefs] = useState(loadPrefs);
  const reducedRef = useRef(
    typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false }
  );
  const [reducedMotion, setReducedMotion] = useState(reducedRef.current.matches);

  // Listen for OS reduced-motion changes
  useEffect(() => {
    const mq = reducedRef.current;
    const handler = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, []);

  // Sync cross-tab changes
  useEffect(() => {
    const handler = (e) => {
      if (e.key === STORAGE_KEY) {
        try { setPrefs({ enabled: true, particles: true, ...JSON.parse(e.newValue || '{}') }); } catch {}
      }
    };
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  }, []);

  // Apply data-mk-motion attribute to <html>
  const active = prefs.enabled && !reducedMotion;
  useEffect(() => {
    document.documentElement.dataset.mkMotion = active ? 'on' : 'off';
    return () => { delete document.documentElement.dataset.mkMotion; };
  }, [active]);

  const setEnabled = useCallback((val) => {
    setPrefs(prev => {
      const next = { ...prev, enabled: Boolean(val) };
      savePrefs(next);
      return next;
    });
  }, []);

  const setParticlesVal = useCallback((val) => {
    setPrefs(prev => {
      const next = { ...prev, particles: Boolean(val) };
      savePrefs(next);
      return next;
    });
  }, []);

  return (
    <MotionContext.Provider value={{
      enabled: active,
      particles: prefs.particles && active,
      reducedMotion,
      setEnabled,
      setParticles: setParticlesVal,
      rawEnabled: prefs.enabled,
    }}>
      {children}
    </MotionContext.Provider>
  );
}

export function useMotion() {
  return useContext(MotionContext);
}
