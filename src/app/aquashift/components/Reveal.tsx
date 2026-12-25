"use client";

import { useRef, type ReactNode } from "react";
import { useInView } from "@/app/aquapro/components/useInView";
import styles from "./aquashift.module.css";

/** Fades its content in the first time it scrolls into view. */
export default function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, 0.08);

  return (
    <div ref={ref} data-seen={seen} className={`${styles.reveal} ${className}`}>
      {children}
    </div>
  );
}
