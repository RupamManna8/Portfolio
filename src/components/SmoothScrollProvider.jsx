import { createContext, useContext, useEffect, useMemo, useRef } from "react";
import Lenis from "lenis";

const SmoothScrollContext = createContext(null);

export function SmoothScrollProvider({ children }) {
  const lenisRef = useRef(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return;

    const lenis = new Lenis({
      duration: 1.1,
      lerp: 0.09,
      smoothWheel: true,
      smoothTouch: false,
      wheelMultiplier: 0.9,
    });

    lenisRef.current = lenis;

    let frameId = 0;
    const raf = (time) => {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    };

    frameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useMemo(() => {
    return (target, options = {}) => {
      const lenis = lenisRef.current;

      if (lenis) {
        lenis.scrollTo(target, {
          offset: -96,
          immediate: false,
          duration: 1.1,
          ...options,
        });
        return;
      }

      const element = typeof target === "string" ? document.querySelector(target) : target;
      element?.scrollIntoView({ behavior: "instant", block: "start" });
    };
  }, []);

  const value = useMemo(() => ({ scrollTo }), [scrollTo]);

  return <SmoothScrollContext.Provider value={value}>{children}</SmoothScrollContext.Provider>;
}

export function useSmoothScroll() {
  const context = useContext(SmoothScrollContext);

  if (!context) {
    throw new Error("useSmoothScroll must be used inside SmoothScrollProvider");
  }

  return context;
}
