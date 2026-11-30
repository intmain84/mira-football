import { useEffect, useRef, useState } from "react";

const FADE_DURATION_MS = 200;

// Tab switching with a fade: `activeCode` follows the click at once (tab
// highlight), `displayedCode` swaps once the old content has faded out, and
// `onSwap` runs right at that swap (e.g. to reset a scroll position).
export function useFadeTabs(initialCode: string, onSwap?: () => void) {
  const [activeCode, setActiveCode] = useState(initialCode);
  const [displayedCode, setDisplayedCode] = useState(initialCode);
  const [isVisible, setIsVisible] = useState(true);
  const fadeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (fadeTimeoutRef.current) clearTimeout(fadeTimeoutRef.current);
    };
  }, []);

  const selectTab = (code: string) => {
    if (code === activeCode) return;
    setActiveCode(code);
    setIsVisible(false);
    if (fadeTimeoutRef.current) clearTimeout(fadeTimeoutRef.current);
    fadeTimeoutRef.current = setTimeout(() => {
      setDisplayedCode(code);
      onSwap?.();
      setIsVisible(true);
    }, FADE_DURATION_MS);
  };

  return { activeCode, displayedCode, isVisible, selectTab };
}
