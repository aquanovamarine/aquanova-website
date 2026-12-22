import type { CSSProperties } from "react";
import { display } from "@/components/site/fonts";
import { focusRing } from "@/components/site/layout";

// Shared class names for the AquaPro pages, so every section uses the same
// spacing, type and colours. Change a value here and every page follows.
// Palette: deep blue-navy text #0B2F40, muted #4A6372, accent #0B5E84,
// borders #DCE5EA, tinted sections #F3F8FA.

export const sectionPad = "py-[72px] md:py-28";
export const tintedSection = "bg-[#F3F8FA]";

// Where a linked section stops: below the sticky bar on phones, level with the side menu on wide screens.
export const featureAnchor = "scroll-mt-32 lg:scroll-mt-7";

export const eyebrow = "text-base font-semibold text-[#0B5E84]";
export const sectionTitle = `${display.className} text-[clamp(32px,4vw,52px)] font-bold leading-[1.06] tracking-[-0.02em] text-[#0B2F40]`;

const buttonBase = `inline-flex min-h-[54px] items-center rounded-lg px-7 text-[17px] font-semibold transition-colors ${focusRing}`;
export const primaryButton = `${buttonBase} bg-[#0B5E84] text-white hover:bg-[#0B4D6B]`;
export const secondaryButton = `${buttonBase} border border-[#B9CCD6] bg-white text-[#0B2F40] hover:border-[#0B5E84]`;

export const textLink = `rounded font-semibold text-[#0B5E84] underline hover:text-[#073E57] ${focusRing}`;
export const lead = "max-w-[62ch] text-lg text-[#4A6372]";

// White cards inside the product demos.
export const demoCard = "rounded-[10px] border border-[#D3E1E8] bg-white px-4 py-3.5";
export const demoTitle = `${display.className} font-semibold text-[#19697A]`;
export const sampleNote = "text-sm text-[#4A6372]";

// Colour sets shared by the dashboard tiles and the feature icons.
export const tones = {
  blue: "border-[#3B74E0] bg-[#DBE8FD] text-[#1D4FB8]",
  yellow: "border-[#D9AB14] bg-[#FBF8C5] text-[#7A5200]",
  red: "border-[#D63C54] bg-[#FADDE0] text-[#A10D28]",
  purple: "border-[#9A4FD1] bg-[#E6D2FB] text-[#6A12A8]",
  orange: "border-[#DD8350] bg-[#F9E4D6] text-[#9A3A10]",
  green: "border-[#39AD66] bg-[#DDFDE3] text-[#13703A]",
  teal: "border-[#26B294] bg-[#CFFDF0] text-[#0B6E5C]",
  navy: "border-[#3D5C85] bg-[#DCE6F1] text-[#1D3F6B]",
};

/** Sets when an animation in aquapro.module.css starts, in seconds. */
export const startAt = (seconds: number) => ({ "--d": `${seconds.toFixed(2)}s` }) as CSSProperties;
