"use client";

import { useEffect, useSyncExternalStore } from "react";
import { motion } from "motion/react";

function subscribeReducedMotion(callback: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

export default function Template({ children }: { children: React.ReactNode }) {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  useEffect(() => {
    // Scroll window smoothly to top on route change if not targeting a hash anchor
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number, opts?: { immediate?: boolean }) => void } }).__lenis;
      lenis?.scrollTo?.(0, { immediate: true });
    }
  }, []);

  if (reducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.28,
        ease: [0.22, 1, 0.36, 1], // Editorial fluid easing
      }}
      style={{ willChange: "opacity, transform" }}
      className="w-full flex-1 flex flex-col"
    >
      {children}
    </motion.div>
  );
}
