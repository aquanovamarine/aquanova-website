import type { ReactNode } from "react";
import type { FeatureId } from "../content";
import { tones } from "./styles";

// AquaPro page icons. Decorative: the text beside them carries the meaning.

export function ShipIcon({ size = 22 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 17l1.6 3h14.8L21 17z" />
      <path d="M5 17V12h14v5" />
      <path d="M9 12V7h6v5" />
      <path d="M12 7V4" />
    </svg>
  );
}

const featureShapes: Record<FeatureId, ReactNode> = {
  voyage: (
    <>
      <circle cx="22" cy="22" r="17" />
      <path d="m28 16-4 9-8 3 3-9z" />
    </>
  ),
  emissions: <path d="M8 34Q4 10 38 7q1 30-24 28M6 40q6-16 20-22" />,
  maintenance: <path d="M38 12a10 10 0 0 1-13 12L13 38a5 5 0 0 1-7-7l14-12A10 10 0 0 1 32 6l-6 6 6 6z" />,
  spares: <path d="m22 4 16 9v18l-16 9-16-9V13zM6 13l16 9 16-9M22 22v18" />,
  procurement: <path d="M10 4h24v36l-6-4-6 4-6-4-6 4zM16 14h12M16 22h12" />,
  qhse: (
    <>
      <rect x="8" y="7" width="28" height="33" rx="3" />
      <path d="M16 4h12v7H16zM15 25l5 5 9-10" />
    </>
  ),
  certificates: (
    <>
      <circle cx="22" cy="16" r="11" />
      <path d="m15 25-3 15 10-5 10 5-3-15M17 16l4 4 6-7" />
    </>
  ),
  fleet: <path d="M5 25h34l-5 13H11zM12 25v-9h20v9M22 16V6M22 6h8" />,
};

const featureTones: Record<FeatureId, keyof typeof tones> = {
  voyage: "blue",
  emissions: "green",
  maintenance: "orange",
  spares: "purple",
  procurement: "yellow",
  qhse: "red",
  certificates: "teal",
  fleet: "navy",
};

/** A feature's icon on a softly tinted square, in the feature's own colour. */
export function FeatureIcon({ id, className = "" }: { id: FeatureId; className?: string }) {
  return (
    <span className={`grid size-14 place-items-center rounded-xl ${tones[featureTones[id]]} ${className}`}>
      <svg aria-hidden="true" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="size-8">
        {featureShapes[id]}
      </svg>
    </span>
  );
}
