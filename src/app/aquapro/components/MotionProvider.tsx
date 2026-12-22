"use client";

import { createContext, useContext, useState, useSyncExternalStore, type ReactNode } from "react";
import { body } from "@/components/site/fonts";
import { focusRing, pageScale } from "@/components/site/layout";
import motion from "./aquapro.module.css";

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

const subscribe = (onChange: () => void) => {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const prefersReduced = () => window.matchMedia(reducedMotionQuery).matches;
// The server can't know the visitor's setting, so the page starts as "motion allowed".
const serverSnapshot = () => false;

type Motion = {
  /** The visitor pressed "Pause motion". */
  paused: boolean;
  /** The device asks for reduced motion. */
  reduced: boolean;
};

const MotionContext = createContext<Motion>({ paused: false, reduced: false });

export const useMotion = () => useContext(MotionContext);

/** Wraps the page's animated content and adds the "Pause motion" button. */
export default function MotionProvider({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  const reduced = useSyncExternalStore(subscribe, prefersReduced, serverSnapshot);

  return (
    <MotionContext.Provider value={{ paused, reduced }}>
      <div className={`${motion.root} ${paused ? motion.paused : ""}`}>{children}</div>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        className={`${body.className} ${motion.motionButton} ${pageScale} fixed bottom-4 right-4 z-30 min-h-11 rounded-full border border-[#D3E1E8] bg-white px-4 text-sm font-semibold text-[#0B2F40] shadow-[0_3px_14px_rgba(12,48,62,0.2)] ${focusRing}`}
      >
        {paused ? "Play motion" : "Pause motion"}
      </button>
    </MotionContext.Provider>
  );
}
