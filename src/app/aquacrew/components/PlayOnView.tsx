"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./aquacrew.module.css";

/** Plays the animations inside it once, when it scrolls into view. */
export default function PlayOnView({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { threshold: 0.3 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={seen ? styles.play : undefined}>
      {children}
    </div>
  );
}
