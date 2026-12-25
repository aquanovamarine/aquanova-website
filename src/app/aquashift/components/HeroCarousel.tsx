"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { heroScreens } from "../content";
import styles from "./aquashift.module.css";
import ScreenStack from "./ScreenStack";
import { useReducedMotion } from "./useReducedMotion";

/** The application preview in the hero: three screenshots that rotate until paused. */
export default function HeroCarousel() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  // The visitor's own choice; until they make one, it plays unless the device asks for reduced motion.
  const [choice, setChoice] = useState<boolean | null>(null);
  const [hovered, setHovered] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const reduced = useReducedMotion();
  const playing = choice ?? !reduced;

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      role="group"
      aria-roledescription="carousel"
      aria-label="AquaShift application screens"
      className="rounded-[20px] border border-white/15 bg-white/[0.07] p-2.5 shadow-[0_30px_70px_-20px_rgba(0,12,22,0.7)] sm:p-4"
    >
      {/* Waits while the mouse is on the screenshot, so it can be read */}
      <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
        <div aria-live={playing ? "off" : "polite"}>
          <ScreenStack screens={heroScreens} active={active} sizes="(min-width: 1024px) 56vw, 92vw" priority />
        </div>
      </div>
      <div className="mt-2.5 flex items-center gap-1 sm:mt-3 sm:gap-2">
        {heroScreens.map(({ id, title }, i) => {
          const on = i === active;
          return (
            <button
              key={id}
              type="button"
              aria-label={`Show ${title}`}
              aria-pressed={on}
              onClick={() => setActive(i)}
              className={`min-h-11 min-w-0 flex-1 rounded-md px-1 text-left text-sm font-semibold transition-colors sm:px-2 sm:text-[15px] ${
                on ? "text-white" : "text-[#B5D3DC] hover:text-white"
              }`}
            >
              {title}
              <span aria-hidden="true" className="mt-1.5 block h-[3px] overflow-hidden rounded-full bg-white/20">
                {on && (
                  <span
                    data-running={playing && !hovered && onScreen}
                    onAnimationEnd={() => setActive((active + 1) % heroScreens.length)}
                    className={`${styles.progress} block h-full rounded-full bg-[#2FD0AE]`}
                  />
                )}
              </span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setChoice(!playing)}
          aria-label={playing ? "Pause screenshot rotation" : "Play screenshot rotation"}
          className="ml-1 grid size-11 flex-none place-items-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/15"
        >
          {playing ? <Pause aria-hidden="true" className="size-[18px]" /> : <Play aria-hidden="true" className="size-[18px]" />}
        </button>
      </div>
    </div>
  );
}
