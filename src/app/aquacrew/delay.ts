import type { CSSProperties } from "react";

/** Sets --d, the start time (in seconds) that aquacrew.module.css uses for an element's animation. */
export const delay = (seconds: number) => ({ "--d": `${Number(seconds.toFixed(2))}s` }) as CSSProperties;
