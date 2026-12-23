"use client";

import { useState, type KeyboardEvent, type MouseEvent } from "react";
import { ChevronDown } from "lucide-react";
import { focusRing } from "@/components/site/layout";
import BackToAquapro from "./BackToAquapro";
import { ShipIcon } from "./icons";
import { useActiveSection } from "./useActiveSection";

// The feature list's menu, drawn as a voyage: each section is a stop on a line, and a ship
// sits at the section being read. A sticky side menu on wide screens, a sticky top bar below that.

type Section = { id: string; title: string };

// Height of one stop in the side menu, in px; the ship moves by this much per section.
const STOP = 48;

const glide = "duration-500 ease-out motion-reduce:transition-none";
const ship = "flex items-center justify-center rounded-full bg-[#0B5E84] text-white shadow-[0_0_0_4px_#E3F1F8]";

const stopDot = (reached: boolean) =>
  `rounded-full border-2 transition-colors ${reached ? "border-[#0B5E84] bg-[#0B5E84]" : "border-[#A9C0CC] bg-white"}`;

const linkText = (i: number, active: number) => {
  if (i === active) return "font-semibold text-[#0B2F40]";
  return i < active ? "text-[#0B5E84]" : "text-[#4A6372]";
};

export default function FeatureNav({ sections }: { sections: Section[] }) {
  const active = useActiveSection(sections);
  const [open, setOpen] = useState(false);
  const percent = (i: number) => `${(i / Math.max(sections.length - 1, 1)) * 100}%`;

  const goTo = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    setOpen(false);
    // Leave "open in a new tab" and similar clicks to the browser.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const section = document.getElementById(id);
    if (!section) return;
    e.preventDefault();
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    section.focus({ preventScroll: true });
    section.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
    window.history.pushState(null, "", `#${id}`);
  };

  const closeOnEscape = (e: KeyboardEvent) => {
    if (e.key === "Escape") setOpen(false);
  };

  return (
    <>
      {/* Wide screens: side menu */}
      <nav aria-label="Features" className="sticky top-[108px] hidden w-[304px] flex-none lg:block">
        <p className="mb-3.5 text-xs font-semibold tracking-[0.1em] text-[#4A6372]">ON THIS PAGE</p>
        <div className="relative">
          <span
            aria-hidden="true"
            style={{ top: STOP / 2, height: STOP * (sections.length - 1) }}
            className="absolute left-[17px] w-0.5 bg-[#D3E1E8]"
          />
          <span
            aria-hidden="true"
            style={{ top: STOP / 2, height: STOP * active }}
            className={`absolute left-[17px] w-0.5 bg-[#0B5E84] transition-[height] ${glide}`}
          />
          <span
            aria-hidden="true"
            style={{ transform: `translateY(${STOP * active}px)` }}
            className={`absolute inset-x-0 top-0.5 h-11 rounded-full bg-[#E3F1F8] transition-transform ${glide}`}
          />
          <ol className="relative m-0 list-none p-0">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={(e) => goTo(e, s.id)}
                  aria-current={i === active ? "location" : undefined}
                  style={{ height: STOP }}
                  className={`relative flex items-center whitespace-nowrap rounded-full pl-[52px] text-[14.5px] transition-colors hover:text-[#0B2F40] ${linkText(i, active)} ${focusRing} focus-visible:-outline-offset-[3px]`}
                >
                  <span aria-hidden="true" className={`absolute left-3 size-3 ${stopDot(i <= active)}`} />
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
          <span
            aria-hidden="true"
            style={{ transform: `translateY(${STOP * active}px)` }}
            className={`pointer-events-none absolute left-0 top-1.5 size-9 transition-transform ${ship} ${glide}`}
          >
            <ShipIcon size={18} />
          </span>
        </div>
        <BackToAquapro className="mt-6" />
      </nav>

      {/* Phones and tablets: a bar below the navbar that opens the same menu. The white block above it hides the page behind the navbar. */}
      <div
        onKeyDown={closeOnEscape}
        className="sticky top-[76px] z-30 border-b border-[#DCE5EA] bg-white before:absolute before:inset-x-0 before:bottom-full before:h-[76px] before:bg-white shadow-[0_6px_18px_rgba(7,36,51,0.08)] lg:hidden"
      >
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="feature-menu"
          className={`flex min-h-[60px] w-full items-center gap-3 px-6 py-2 text-left ${focusRing} focus-visible:-outline-offset-[3px]`}
        >
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="text-xs text-[#4A6372]">
              Section {active + 1} of {sections.length}
            </span>
            <span className="truncate font-semibold">{sections[active].title}</span>
          </span>
          <ChevronDown aria-hidden="true" className={`size-5 flex-none text-[#0B5E84] transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
        <div aria-hidden="true" className="relative mx-10 mb-2 h-8">
          <span className="absolute inset-x-0 top-[15px] h-0.5 bg-[#D3E1E8]" />
          <span style={{ width: percent(active) }} className={`absolute left-0 top-[15px] h-0.5 bg-[#0B5E84] transition-[width] ${glide}`} />
          {sections.map((s, i) => (
            <span key={s.id} style={{ left: percent(i) }} className={`absolute top-[11px] -ml-[5px] size-2.5 ${stopDot(i <= active)}`} />
          ))}
          <span style={{ left: percent(active) }} className={`absolute top-0 -ml-4 size-8 transition-[left] ${ship} ${glide}`}>
            <ShipIcon size={18} />
          </span>
        </div>
        {open && (
          <nav
            id="feature-menu"
            aria-label="Features"
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-180px)] overflow-y-auto border-y border-[#DCE5EA] bg-white px-6 pb-5 pt-2 shadow-[0_18px_30px_rgba(7,36,51,0.12)]"
          >
            <ol className="m-0 list-none p-0">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    onClick={(e) => goTo(e, s.id)}
                    aria-current={i === active ? "location" : undefined}
                    className={`flex min-h-[46px] items-center rounded-lg px-3 text-[15px] ${linkText(i, active)} ${i === active ? "bg-[#E3F1F8]" : ""} ${focusRing} focus-visible:-outline-offset-[3px]`}
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
            <BackToAquapro className="mt-4" />
          </nav>
        )}
      </div>
    </>
  );
}
