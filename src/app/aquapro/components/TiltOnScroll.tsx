"use client";

import { useEffect, useRef, type ReactNode } from "react";
import motion from "./aquapro.module.css";

/** Leans its content back while it is low on the screen and straightens it as the visitor scrolls. */
export default function TiltOnScroll({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const el = ref.current;
      if (!el) return;
      // 1 (fully tilted) when the top is near the bottom of the window, 0 (flat) near the top.
      const tilt = (el.getBoundingClientRect().top / window.innerHeight - 0.15) / 0.7;
      el.style.setProperty("--tilt", Math.min(1, Math.max(0, tilt)).toFixed(3));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // The outer box stays flat, so its position can be measured while the inner one tilts.
  return (
    <div ref={ref} className={motion.tilt}>
      <div>{children}</div>
    </div>
  );
}
