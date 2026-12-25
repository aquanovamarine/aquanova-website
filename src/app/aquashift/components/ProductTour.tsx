"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { tour, tourSection } from "../content";
import ScreenStack from "./ScreenStack";

const tourScreens = tour.map((view) => view.screen);

/** Three views of the application, chosen from the tabs beside the screenshot. */
export default function ProductTour() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = tour[active];

  // The tabs are a column on wide screens and a row on small ones, so both pairs of arrow keys work.
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = tour.length - 1;
    let next: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = active === last ? 0 : active + 1;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = active === 0 ? last : active - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,0.36fr)_minmax(0,1fr)] lg:gap-8">
      <div role="tablist" aria-label={tourSection.label} onKeyDown={onKeyDown} className="grid grid-cols-3 gap-2 lg:grid-cols-1 lg:gap-3">
        {tour.map(({ screen, text }, i) => {
          const on = i === active;
          return (
            <button
              key={screen.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tour-tab-${screen.id}`}
              aria-selected={on}
              aria-controls="tour-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className={`min-h-12 rounded-xl border px-2 py-3 text-center transition-colors md:px-5 md:text-left lg:py-5 ${
                on ? "border-[#13637D] bg-[#13637D] text-white" : "border-[#D3E1E8] bg-white text-[#0B2F40] hover:border-[#26B294]"
              }`}
            >
              <span className="block text-[15px] font-semibold md:text-lg">{screen.title}</span>
              <span className={`mt-1 hidden text-[15px] leading-snug md:block ${on ? "text-[#DCEBF3]" : "text-[#4A6372]"}`}>{text}</span>
            </button>
          );
        })}
      </div>
      <div id="tour-panel" role="tabpanel" aria-labelledby={`tour-tab-${current.screen.id}`} tabIndex={0} className="rounded-2xl">
        <div className="rounded-2xl border border-[#D3E1E8] bg-white p-2 shadow-[0_24px_60px_rgba(12,48,62,0.12)] sm:p-3">
          <ScreenStack screens={tourScreens} active={active} sizes="(min-width: 1024px) 66vw, 92vw" />
        </div>
        <p className="mt-4 text-[#4A6372] md:text-lg">{current.caption}</p>
      </div>
    </div>
  );
}
