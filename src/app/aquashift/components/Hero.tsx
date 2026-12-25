import motion from "@/app/aquapro/components/aquapro.module.css";
import { startAt } from "@/app/aquapro/components/styles";
import { display } from "@/components/site/fonts";
import { container } from "@/components/site/layout";
import { hero } from "../content";
import styles from "./aquashift.module.css";
import HeroCarousel from "./HeroCarousel";

const words = [
  ...hero.title.before.split(" ").map((text) => ({ text, accent: false })),
  ...hero.title.accent.split(" ").map((text) => ({ text, accent: true })),
];

const button = "inline-flex min-h-[54px] items-center rounded-full px-7 text-base font-semibold transition-colors md:text-[17px]";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className={`${styles.ocean} ${styles.dark} text-white`}>
      {/* The top padding leaves room for the floating navbar */}
      <div
        className={`${container} grid items-center gap-x-12 gap-y-11 pb-24 pt-[104px] md:pb-32 md:pt-[132px] lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:pb-40 lg:pt-[152px]`}
      >
        <div>
          <p
            className={`${display.className} ${motion.rise} text-base font-bold leading-tight text-[#7FDCFB] md:text-xl`}
            style={startAt(0.1)}
          >
            {hero.label}
          </p>
          <h1
            id="hero-title"
            className={`${display.className} mt-4 text-[clamp(38px,4.3vw,68px)] font-bold leading-[1.04] tracking-[-0.03em]`}
          >
            {words.map((w, i) => (
              <span key={w.text}>
                <span className={`${motion.word} ${w.accent ? "text-[#5FE3C6]" : ""}`} style={startAt(0.2 + i * 0.1)}>
                  {w.text}
                </span>{" "}
              </span>
            ))}
          </h1>
          <p className={`${motion.rise} mt-5 max-w-[33em] leading-normal text-[#DCEBF3] md:text-lg`} style={startAt(0.6)}>
            {hero.text}
          </p>
          <div className={`${motion.rise} mt-7 flex flex-wrap gap-3`} style={startAt(0.7)}>
            <a href="#explore" className={`${button} bg-white text-[#0B2F40] hover:bg-[#E3F1F8]`}>
              Explore AquaShift
            </a>
            <a href="#contactus" className={`${button} border border-white/45 text-white hover:bg-white/15`}>
              Talk to Sales
            </a>
          </div>
          <ul
            className={`${motion.rise} m-0 mt-7 flex list-none flex-wrap gap-x-5 gap-y-2 p-0 text-[15px] text-[#B5D3DC]`}
            style={startAt(0.8)}
          >
            {hero.facts.map((fact) => (
              <li key={fact} className="flex items-center gap-2">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-[#2FD0AE]" />
                {fact}
              </li>
            ))}
          </ul>
        </div>
        <div className={motion.rise} style={startAt(0.45)}>
          <HeroCarousel />
        </div>
      </div>

      {/* The sea's surface, where the hero meets the white page */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        className="absolute inset-x-0 -bottom-px h-14 w-full md:h-[88px]"
      >
        <path d="M0 46Q180 0 360 40T720 44T1080 34T1440 48V110H0Z" fill="#2FD0AE" opacity="0.16" />
        <path d="M0 66Q180 26 360 62T720 62T1080 58T1440 62V110H0Z" fill="#7FDCFB" opacity="0.2" />
        <path d="M0 86Q180 54 360 82T720 82T1080 80T1440 82V110H0Z" fill="#FFFFFF" />
      </svg>
    </section>
  );
}
