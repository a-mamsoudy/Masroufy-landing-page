"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Plays the bar animations inside it (.bar-rise, .bar-grow in globals.css) once, the first time
 * the block is on screen: on page load for the hero, on scroll for cards further down.
 */
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-inview={inView} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
