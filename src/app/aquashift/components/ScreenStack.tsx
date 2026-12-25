import type { Screen } from "../content";
import styles from "./aquashift.module.css";

type Props = {
  screens: Screen[];
  /** Index of the screenshot on show. */
  active: number;
  /** The `sizes` of the images from 640px up. */
  sizes: string;
  /** Load the first screenshot straight away, for the one at the top of the page. */
  priority?: boolean;
};

/** Screenshots stacked in one fixed-ratio box, so changing between them never moves the page. */
export default function ScreenStack({ screens, active, sizes, priority = false }: Props) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#F4F7FA] sm:aspect-[1440/679]">
      {screens.map(({ id, alt }, i) => (
        <picture key={id} data-on={i === active} className={`${styles.screen} absolute inset-0`}>
          {/* Phones get a closer crop, so the app's text stays readable */}
          <source media="(max-width: 639px)" srcSet={`/aquashift/${id}-phone.webp`} />
          <img
            src={`/aquashift/${id}-1440.webp`}
            srcSet={`/aquashift/${id}-960.webp 960w, /aquashift/${id}-1440.webp 1440w`}
            sizes={sizes}
            alt={alt}
            width={1440}
            height={679}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority && i === 0 ? "high" : "low"}
            decoding="async"
            className="size-full object-cover object-left-top"
          />
        </picture>
      ))}
    </div>
  );
}
