"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { focusRing } from "@/components/site/layout";
import { demosTitle, demoTabs, type DemoId } from "../content";
import AppFrame from "./AppFrame";
import motion from "./aquapro.module.css";
import PositionReport from "./demos/PositionReport";
import QuoteComparison from "./demos/QuoteComparison";
import WorkOrder from "./demos/WorkOrder";
import { sampleNote, sectionTitle } from "./styles";
import { useInView } from "./useInView";

const demos: Record<DemoId, ReactNode> = {
  position: <PositionReport />,
  "work-order": <WorkOrder />,
  quotes: <QuoteComparison />,
};

/** "The platform in operation": a pill switcher beside the heading, one animated demo below. */
export default function ScreenTabs() {
  const [active, setActive] = useState(0);
  const [plays, setPlays] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);
  const seen = useInView(panelRef, 0.35);
  const current = demoTabs[active];

  const open = (index: number) => {
    setActive(index);
    setPlays((n) => n + 1);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = demoTabs.length - 1;
    let next: number | null = null;
    if (e.key === "ArrowRight") next = active === last ? 0 : active + 1;
    if (e.key === "ArrowLeft") next = active === 0 ? last : active - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    open(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="flex flex-col gap-7">
      <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-[18px]">
        <h2 id="screens-title" className={sectionTitle}>
          {demosTitle}
        </h2>
        <div
          role="tablist"
          aria-labelledby="screens-title"
          onKeyDown={onKeyDown}
          className="flex flex-wrap gap-1.5 rounded-[28px] border border-[#DCE5EA] bg-[#F3F8FA] p-1.5"
        >
          {demoTabs.map((tab, i) => {
            const on = i === active;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`demo-tab-${tab.id}`}
                aria-selected={on}
                aria-controls="demo-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => open(i)}
                className={`min-h-11 rounded-full px-5 text-[15px] font-semibold transition-colors ${focusRing} ${
                  on ? "bg-[#0B5E84] text-white" : "text-[#0B2F40] hover:bg-white"
                }`}
              >
                {tab.title}
              </button>
            );
          })}
        </div>
      </div>
      <div
        ref={panelRef}
        id="demo-panel"
        role="tabpanel"
        aria-labelledby={`demo-tab-${current.id}`}
        tabIndex={0}
        className={`rounded-2xl ${focusRing}`}
      >
        <AppFrame vessel="MV Example">
          {/* A new key restarts the animation: on every tab press, and when the demo first scrolls into view. */}
          <div key={`${plays}-${seen}`} className={`${motion.playOnce} flex min-h-[430px] flex-col gap-3 p-3.5 sm:p-[18px]`}>
            {demos[current.id]}
          </div>
        </AppFrame>
        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5">
          <p className="text-lg text-[#4A6372]">{current.caption}</p>
          <p className={sampleNote}>Sample data</p>
        </div>
      </div>
    </div>
  );
}
