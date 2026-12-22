"use client";

import { useEffect, useRef, useState } from "react";
import { display } from "@/components/site/fonts";
import { focusRing } from "@/components/site/layout";
import { cii } from "../content";
import motion from "./aquapro.module.css";
import { useMotion } from "./MotionProvider";
import SectionIntro from "./SectionIntro";
import { demoCard, demoTitle, lead, sampleNote } from "./styles";
import { useInView } from "./useInView";

const autoStartMs = 900;
const countMs = 1200;

/** Moves smoothly between 0 and 1 as `on` changes, or jumps straight there when motion is off. */
function useProgress(on: boolean, still: boolean) {
  const target = on ? 1 : 0;
  const [progress, setProgress] = useState(0);
  const latest = useRef(0);

  useEffect(() => {
    const update = (value: number) => {
      latest.current = value;
      setProgress(value);
    };
    if (still) {
      update(target);
      return;
    }
    const from = latest.current;
    if (from === target) return;
    const startedAt = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const elapsed = Math.min(1, Math.max(0, (now - startedAt) / countMs));
      update(from + (target - from) * elapsed);
      if (elapsed < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [target, still]);

  return progress;
}

/** Emissions section: a working exclusion switch beside a panel showing its effect on the report. */
export default function CiiExclusion() {
  const { paused, reduced } = useMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const seen = useInView(sectionRef, 0.25);
  const [autoOn, setAutoOn] = useState(false);
  // Once the visitor uses the switch, their choice wins over the automatic start.
  const [choice, setChoice] = useState<boolean | null>(null);
  const on = choice ?? (autoOn || reduced);
  const progress = useProgress(on, paused || reduced);

  useEffect(() => {
    if (!seen || paused) return;
    const timer = setTimeout(() => setAutoOn(true), autoStartMs);
    return () => clearTimeout(timer);
  }, [seen, paused]);

  const { exclusion } = cii;

  return (
    <div ref={sectionRef} className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
      <div>
        <SectionIntro label={cii.label} title={cii.title} titleId="cii-title">
          <p className={lead}>{cii.text}</p>
        </SectionIntro>

        <div className={`${demoCard} mt-[30px]`}>
          <div className="flex flex-wrap items-center gap-x-3">
            <button
              type="button"
              role="switch"
              aria-checked={on}
              onClick={() => setChoice(!on)}
              className={`inline-flex min-h-11 items-center gap-3 rounded font-semibold ${focusRing}`}
            >
              <span
                aria-hidden="true"
                className={`relative h-[26px] w-[46px] rounded-full transition-colors duration-300 ${on ? "bg-[#19697A]" : "bg-[#7F98A4]"}`}
              >
                <span
                  className={`absolute left-[3px] top-[3px] size-5 rounded-full bg-white transition-transform duration-300 ${on ? "translate-x-5" : ""}`}
                />
              </span>
              CII exclusion
            </button>
            <span className={sampleNote}>Switch it to see the effect</span>
          </div>
          <div
            className={`mt-3 rounded-[9px] border px-4 py-3.5 text-sm transition duration-500 ${
              on ? "border-[#19697A]" : "border-[#D3E1E8] opacity-60"
            }`}
          >
            <strong className="font-semibold">{exclusion.title}</strong>{" "}
            <span
              className={`inline-block rounded-full bg-[#D3F3FA] px-2.5 py-[3px] text-[12.5px] font-semibold text-[#0B5566] ${on ? "" : "invisible"}`}
            >
              Applied to CII
            </span>
            <span className="mt-1 block text-[13px] text-[#4A6372]">{exclusion.detail}</span>
          </div>
        </div>

        <ul className="m-0 mt-[34px] grid list-none gap-x-10 gap-y-[26px] p-0 sm:grid-cols-2">
          {cii.points.map((p) => (
            <li key={p.title} className="border-t-2 border-[#6DB4CB] pt-4">
              <h3 className={`${display.className} text-[19px] font-semibold leading-[1.3]`}>{p.title}</h3>
              <p className="mt-1 text-[#4A6372]">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <div
        className={`${display.className} rounded-2xl border border-[#D3E1E8] bg-white p-[18px] text-sm leading-[1.4] shadow-[0_24px_60px_rgba(12,48,62,0.12)]`}
      >
        <p className={`${demoTitle} mb-2.5 text-[15px]`}>CII impact: whole report</p>
        <dl className="m-0">
          {cii.consumption.map((row) => (
            <div key={row.label} className="py-[9px]">
              <div className="flex justify-between gap-2.5">
                <dt className="font-semibold">{row.label}</dt>
                <dd className="m-0 flex-none font-medium tabular-nums text-[#4A6372]">
                  <span className={row.excluded ? "font-bold" : undefined}>
                    {(row.excluded ? exclusion.fuel * progress : 0).toFixed(3)}
                  </span>{" "}
                  of {row.reported.toFixed(2)} MT
                </dd>
              </div>
              <div aria-hidden="true" className="mt-1.5 h-[7px] overflow-hidden rounded-full bg-[#E6EDF1]">
                {row.excluded && (
                  <div
                    style={{ width: `${(exclusion.fuel / row.reported) * 100}%` }}
                    className={`h-full bg-[#19697A] ${motion.gauge} ${on ? motion.gaugeOn : ""}`}
                  />
                )}
              </div>
            </div>
          ))}
        </dl>
        <p className="mt-2 flex items-baseline justify-between border-t border-[#D3E1E8] pt-3 font-semibold">
          CO₂ excluded{" "}
          <span className="text-2xl font-bold tabular-nums">{(exclusion.co2 * progress).toFixed(2)} t</span>
        </p>
        <p
          // Read out only when the visitor uses the switch, not on the automatic start.
          aria-live={choice === null ? "off" : "polite"}
          className={`mt-3 rounded-[7px] px-3 py-[9px] text-[13px] font-semibold transition-colors duration-500 ${
            on ? "bg-[#DDF5E5] text-[#0F6535]" : "bg-[#EEF2F4] text-[#4A6372]"
          }`}
        >
          {on ? "Exclusion is within reported consumption" : "No exclusion recorded"}
        </p>
        <p className={`${sampleNote} mt-2.5`}>Sample data</p>
      </div>
    </div>
  );
}
