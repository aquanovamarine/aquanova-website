import type { Metadata } from "next";
import { CalendarRange, ChartLine, Clock, FileText, ShieldCheck, Ship, type LucideIcon } from "lucide-react";
import SectionIntro from "@/app/aquapro/components/SectionIntro";
import { lead, primaryButton, sectionPad, textLink, tintedSection } from "@/app/aquapro/components/styles";
import { absoluteUrl, gmailUrl, whatsappUrl } from "@/app/aquapro/links";
import Footer from "@/app/landing-page/components/footer";
import { body, display } from "@/components/site/fonts";
import { container, pageScale } from "@/components/site/layout";
import SiteHeader from "@/components/site/SiteHeader";
import { CONTACT_DETAILS, ROUTES } from "@/utils/constants";
import styles from "./components/aquashift.module.css";
import Hero from "./components/Hero";
import ProductTour from "./components/ProductTour";
import Reveal from "./components/Reveal";
import { capabilities, capabilitiesSection, regulations, salesCta, seoDescription, tourSection } from "./content";

export const metadata: Metadata = {
  title: "AquaShift – Work & Rest Hour Management Software | Aquanova",
  description: seoDescription,
  alternates: { canonical: absoluteUrl(ROUTES.aquashift) },
  openGraph: {
    title: "AquaShift – Clarity for every crew hour",
    description: seoDescription,
    url: absoluteUrl(ROUTES.aquashift),
    siteName: "Aquanova",
    type: "website",
    images: [{ url: absoluteUrl("/aquashift/share-image.jpg"), width: 1200, height: 630 }],
  },
};

const salesGmailUrl = `${gmailUrl}&su=${encodeURIComponent("AquaShift sales enquiry")}`;

const icons: Record<(typeof capabilities)[number]["id"], LucideIcon> = {
  crew: Ship,
  timesheets: Clock,
  planning: CalendarRange,
  regime: ShieldCheck,
  visibility: ChartLine,
  reports: FileText,
};

export default function AquashiftPage() {
  return (
    <>
      <SiteHeader />

      <main className={`${body.className} ${pageScale} ${styles.page} bg-white text-base leading-[1.55] text-[#0B2F40]`}>
        <Hero />

        {/* Core capabilities */}
        <section id="features" aria-labelledby="features-title" className="scroll-mt-6">
          <div className={`${container} ${sectionPad} flex flex-col gap-10 md:gap-12`}>
            <Reveal>
              <SectionIntro label={capabilitiesSection.label} title={capabilitiesSection.title} titleId="features-title">
                <p className={lead}>{capabilitiesSection.text}</p>
              </SectionIntro>
            </Reveal>
            <Reveal>
              <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                {capabilities.map(({ id, title, text }) => {
                  const Icon = icons[id];
                  return (
                    <li key={id} className={`${styles.card} rounded-2xl border border-[#DCE5EA] bg-white p-6 lg:p-7`}>
                      <span aria-hidden="true" className="grid size-12 place-items-center rounded-xl bg-[#DDF5EF] text-[#0B6E5C]">
                        <Icon className="size-6" strokeWidth={1.75} />
                      </span>
                      <h3 className={`${display.className} mt-5 text-xl font-semibold leading-[1.3]`}>{title}</h3>
                      <p className="mt-2 text-[#4A6372]">{text}</p>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Product tour */}
        <section id="explore" aria-labelledby="explore-title" className={`scroll-mt-6 ${tintedSection}`}>
          <div className={`${container} ${sectionPad} flex flex-col gap-10 md:gap-12`}>
            <Reveal>
              <SectionIntro label={tourSection.label} title={tourSection.title} titleId="explore-title">
                <p className={lead}>{tourSection.text}</p>
              </SectionIntro>
            </Reveal>
            <Reveal>
              <ProductTour />
            </Reveal>
          </div>
        </section>

        {/* MLC and STCW */}
        <section id="regulations" aria-labelledby="regulations-title" className={`${styles.ocean} ${styles.dark} scroll-mt-6 text-white`}>
          <Reveal className={`${container} ${sectionPad} grid items-center gap-x-20 gap-y-12 lg:grid-cols-2`}>
            <div className="flex flex-col gap-3.5">
              <p className="font-semibold text-[#7FDCFB]">{regulations.label}</p>
              <h2
                id="regulations-title"
                className={`${display.className} text-[clamp(32px,4vw,52px)] font-bold leading-[1.06] tracking-[-0.02em]`}
              >
                {regulations.title}
              </h2>
              <p className="max-w-[62ch] text-lg text-[#DCEBF3]">{regulations.text}</p>
              <ul className="m-0 flex list-none flex-wrap gap-x-7 p-0">
                {regulations.sources.map(({ label, href }) => (
                  <li key={href}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center rounded font-semibold text-[#7FDCFB] underline underline-offset-4 hover:text-white"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <dl className="m-0 grid gap-6 sm:grid-cols-2 sm:gap-10">
              {regulations.limits.map(({ value, label }) => (
                <div key={value} className="flex flex-col-reverse justify-end gap-3 border-t-2 border-[#2FD0AE] pt-5">
                  <dt className="text-lg leading-snug text-[#DCEBF3]">{label}</dt>
                  <dd className={`${display.className} m-0 text-[clamp(52px,6vw,88px)] font-bold leading-none tracking-[-0.03em]`}>{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </section>

        {/* Call to action ("contactus" is where the navbar and footer buttons land) */}
        <section id="contactus" aria-labelledby="cta-title" className={`scroll-mt-10 ${sectionPad}`}>
          <Reveal className={container}>
            <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-8 rounded-3xl border border-[#D3E7F0] bg-[linear-gradient(135deg,#E6F3F9_0%,#EAF8F5_100%)] px-6 py-10 sm:px-16 sm:py-[72px]">
              <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-4">
                <h2
                  id="cta-title"
                  className={`${display.className} text-[clamp(32px,4.2vw,56px)] font-bold leading-[1.04] tracking-[-0.025em]`}
                >
                  {salesCta.title}
                </h2>
                <p className="text-lg text-[#3E5866] md:text-xl">{salesCta.text}</p>
              </div>
              <div className="flex min-w-0 flex-col items-start gap-4">
                <a href={salesGmailUrl} target="_blank" rel="noopener noreferrer" className={primaryButton}>
                  Talk to Sales
                </a>
                <p className="text-[#3E5866]">
                  or{" "}
                  <a href={gmailUrl} target="_blank" rel="noopener noreferrer" className={textLink}>
                    {CONTACT_DETAILS.email}
                  </a>{" "}
                  ·{" "}
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={textLink}>
                    WhatsApp
                  </a>
                </p>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <Footer salesLabel="Talk to Sales" />
    </>
  );
}
