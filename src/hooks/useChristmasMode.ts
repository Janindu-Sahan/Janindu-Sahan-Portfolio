import { useEffect, useState } from 'react';

const STORAGE_KEY = 'christmasMode';
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

type Choice = 'on' | 'off' | null;

const readChoice = (): Choice => {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'on' || value === 'off' ? value : null;
  } catch {
    return null;
  }
};

export function useChristmasMode() {
  const [choice, setChoice] = useState<Choice>(readChoice);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia(REDUCED_MOTION).matches);

  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION);
    const update = () => setReducedMotion(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  // On by default in December; an explicit choice by the visitor always wins
  const enabled = choice ? choice === 'on' : new Date().getMonth() === 11;
  const active = enabled && !reducedMotion;

  useEffect(() => {
    document.documentElement.classList.toggle('christmas', active);
  }, [active]);

  // Saved only on click, so the December default never carries over into January
  const toggle = () => {
    const next = enabled ? 'off' : 'on';
    setChoice(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write failures in restricted environments
    }
  };

  return { enabled, active, available: !reducedMotion, toggle };
}
