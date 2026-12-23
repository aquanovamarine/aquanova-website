import { display } from "@/components/site/fonts";
import { container, focusRing } from "@/components/site/layout";
import { hero, heroFacts } from "../content";
import motion from "./aquapro.module.css";
import DashboardDemo from "./DashboardDemo";
import { startAt } from "./styles";

const words = [
  ...hero.title.before.split(" ").map((text) => ({ text, accent: false })),
  ...hero.title.accent.split(" ").map((text) => ({ text, accent: true })),
];

/** The ship photo behind the text. It runs on behind the top of the dashboard and fades to white in a blue curve. */
function ShipBackground() {
  return (
    <div aria-hidden="true" className="absolute inset-x-0 -bottom-[120px] top-0 overflow-hidden bg-[#071B2B] md:-bottom-[230px]">
      <picture>
        <source media="(min-width: 768px)" srcSet="/aquapro/hero-ship-wide.webp" />
        <img
          src="/aquapro/hero-ship-phone.webp"
          alt=""
          fetchPriority="high"
          className="size-full object-cover object-[50%_0] md:object-[50%_42%]"
        />
      </picture>
      {/* Darkens the water behind the text: from the top on phones, from the left on wide screens */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(7,27,43,0.88),rgba(7,27,43,0.62)_55%,rgba(7,27,43,0.05)_85%)] md:bg-[linear-gradient(90deg,rgba(7,27,43,0.86),rgba(7,27,43,0.55)_42%,rgba(7,27,43,0)_68%)]" />
      <div className="absolute inset-x-0 bottom-0 h-[180px] bg-[radial-gradient(85%_100%_at_50%_0%,rgba(11,94,132,0)_60%,rgba(11,94,132,0.6)_70%,#31C4F5_80%,#FFFFFF_97%)] md:h-[340px]" />
    </div>
  );
}

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className={`${motion.playOnce} overflow-x-clip bg-white`}>
      <div className="relative">
        <ShipBackground />
        {/* The top padding leaves room for the floating navbar */}
        <div className={`${container} relative pb-[26svh] pt-[104px] text-white md:pb-16 md:pt-[132px]`}>
          <p
            className={`${display.className} ${motion.rise} text-base font-bold leading-tight text-[#7FDCFB] md:text-[23px]`}
            style={startAt(0.2)}
          >
            {hero.label}
          </p>
          <h1
            id="hero-title"
            className={`${display.className} mt-4 max-w-[11.6em] text-[clamp(35px,4.9vw,74px)] font-bold leading-[1.04] tracking-[-0.03em]`}
          >
            {words.map((w, i) => (
              <span key={w.text}>
                <span className={`${motion.word} ${w.accent ? "text-[#7FDCFB]" : ""}`} style={startAt(0.35 + i * 0.12)}>
                  {w.text}
                </span>{" "}
              </span>
            ))}
          </h1>
          <p className={`${motion.rise} mt-5 max-w-[33em] md:max-w-[21em] lg:max-w-[26em] xl:max-w-[33em] text-base leading-normal text-[#DCEBF3] md:text-lg`} style={startAt(0.9)}>
            {hero.text}
          </p>
          <div className={`${motion.rise} mt-7`} style={startAt(1.05)}>
            <a
              href="#how"
              className={`inline-flex min-h-[54px] items-center rounded-full bg-white px-7 text-base font-semibold text-[#0B2F40] transition-colors hover:bg-[#E3F1F8] md:min-h-[60px] md:text-[17px] ${focusRing}`}
            >
              See how it works
            </a>
          </div>
        </div>
      </div>

      <div className={`${container} relative`}>
        <div className={motion.rise} style={startAt(1.2)}>
          <DashboardDemo />
        </div>
        <dl className="m-0 mt-14 grid grid-cols-2 gap-x-7 gap-y-6 border-t border-[#D3E1E8] pb-14 pt-7 md:pb-16 lg:grid-cols-4">
          {heroFacts.map((f) => (
            <div key={f.label} className="min-w-0">
              <dt className="text-[15px] text-[#4A6372]">{f.label}</dt>
              <dd className={`${display.className} m-0 mt-1 text-[17px] font-semibold leading-[1.25] sm:text-[clamp(18px,1.9vw,23px)]`}>
                {f.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
