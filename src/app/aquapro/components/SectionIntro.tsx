import type { ReactNode } from "react";
import { eyebrow, sectionTitle } from "./styles";

type Props = {
  /** Small label above the title, e.g. "FEATURES". */
  label?: string;
  title: ReactNode;
  /** Id for the heading, so the section can point to it with aria-labelledby. */
  titleId: string;
  /** Extra classes for the heading, e.g. a max width. */
  titleClassName?: string;
  /** Optional paragraph under the title. */
  children?: ReactNode;
  className?: string;
};

// The label + heading pair that opens most AquaPro sections.
export default function SectionIntro({ label, title, titleId, titleClassName = "", children, className = "" }: Props) {
  return (
    <div className={`flex flex-col gap-3.5 ${className}`}>
      {label && <p className={eyebrow}>{label}</p>}
      <h2 id={titleId} className={`${sectionTitle} ${titleClassName}`}>
        {title}
      </h2>
      {children}
    </div>
  );
}
