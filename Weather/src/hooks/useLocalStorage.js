import { useState, useEffect } from "react";

// Works like useState, but the value is saved to (and restored from) localStorage.
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue; // storage blocked or corrupted JSON
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* ignore write errors (private mode, quota) */
    }
  }, [key, value]);

  return [value, setValue];
}
