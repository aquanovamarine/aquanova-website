import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/app/landing-page/components/footer";
import { body, display } from "@/components/site/fonts";
import { container, focusRing, pageScale } from "@/components/site/layout";
import SiteHeader from "@/components/site/SiteHeader";
import { CONTACT_DETAILS, ROUTES } from "@/utils/constants";
import CiiExclusion from "./components/CiiExclusion";
import DashboardDemo from "./components/DashboardDemo";
import HowItWorks from "./components/HowItWorks";
import { FeatureIcon } from "./components/icons";
import MotionProvider from "./components/MotionProvider";
import PhoneDemo from "./components/PhoneDemo";
import ScreenTabs from "./components/ScreenTabs";
import SectionIntro from "./components/SectionIntro";
import {
  lead,
  primaryButton,
  secondaryButton,
  sectionPad,
  textLink,
  tintedSection,
} from "./components/styles";
import {
  complianceSection,
  demoCta,
  features,
  featuresSection,
  hero,
  heroFacts,
  roles,
  rolesSection,
  seoDescription,
} from "./content";
import { absoluteUrl, demoMailto, emailMailto, featureUrl, whatsappUrl } from "./links";

export const metadata: Metadata = {
  title: "AquaPro – Technical Ship Management Software | Aquanova",
  description: seoDescription,
  alternates: { canonical: absoluteUrl(ROUTES.aquapro) },
  openGraph: {
    title: "AquaPro – Every technical process. One platform.",
    description: seoDescription,
    url: absoluteUrl(ROUTES.aquapro),
    siteName: "Aquanova",
    type: "website",
    images: [{ url: absoluteUrl("/aquapro/share-image.jpg"), width: 1200, height: 630 }],
  },
};

export default function AquaproPage() {
  return (
    <>
      <SiteHeader />

      <MotionProvider>
        <main className={`${body.className} ${pageScale} bg-white text-base leading-[1.55] text-[#0B2F40]`}>
          {/* Hero */}
          <section aria-labelledby="hero-title" className="bg-[linear-gradient(180deg,#E6F3F9_0%,#F5FAFC_60%,#FFFFFF_100%)]">
            <div className={`${container} flex flex-col gap-7 pb-14 pt-16 md:gap-8 md:pb-16 md:pt-24`}>
              <p className={`${display.className} text-xl font-bold leading-tight text-[#0B5E84] md:text-[28px]`}>{hero.label}</p>
              <h1
                id="hero-title"
                className={`${display.className} max-w-[1600px] text-balance text-[clamp(40px,6vw,80px)] font-bold leading-[1.02] tracking-[-0.025em]`}
              >
                {hero.title.before}
                <span className="text-[#0B5E84]">{hero.title.accent}</span>
                {hero.title.after}
              </h1>
              <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-7 pt-1.5">
                <p className="max-w-[600px] flex-[1_1_420px] text-lg text-[#4A6372] md:text-xl">{hero.text}</p>
                <div className="flex flex-wrap gap-3">
                  <a href={demoMailto} className={primaryButton}>
                    Book a demo
                  </a>
                  <a href="#how" className={secondaryButton}>
                    See how it works
                  </a>
                </div>
              </div>
            </div>

            <div className={container}>
              <DashboardDemo />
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

          {/* How it works */}
          <section id="how" aria-labelledby="how-title" className={`scroll-mt-6 ${tintedSection}`}>
            <div className={`${container} ${sectionPad}`}>
              <HowItWorks />
            </div>
          </section>

          {/* Features */}
          <section aria-labelledby="features-title">
            <div className={`${container} ${sectionPad} flex flex-col gap-12`}>
              <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
                <SectionIntro title={featuresSection.title} titleId="features-title" titleClassName="max-w-[900px]">
                  <p className={lead}>{featuresSection.text}</p>
                </SectionIntro>
                <Link href={ROUTES.aquaproFeatures} className={`${textLink} py-2.5 text-[17px] no-underline hover:underline`}>
                  Full feature list →
                </Link>
              </div>
              <ul className="m-0 grid list-none grid-cols-1 border-l border-t border-[#DCE5EA] p-0 sm:grid-cols-2 lg:grid-cols-4">
                {features.map((f) => (
                  <li key={f.id} className="border-b border-r border-[#DCE5EA]">
                    <Link
                      href={featureUrl(f.id)}
                      className={`group flex h-full flex-col gap-3 px-[26px] pb-[30px] pt-7 transition-colors hover:bg-[#F3F8FA] ${focusRing} focus-visible:-outline-offset-[3px]`}
                    >
                      <span aria-hidden="true" className="flex items-start justify-between text-[#0B5E84]">
                        <FeatureIcon id={f.id} className="transition-transform group-hover:-translate-y-1" />
                        <span className="text-xl transition-transform group-hover:translate-x-1">→</span>
                      </span>
                      <h3 className={`${display.className} text-[19px] font-semibold leading-[1.3]`}>{f.title}</h3>
                      <p className="text-[#4A6372]">{f.line}</p>
                      <ul className="m-0 list-none p-0 text-sm leading-[1.7]">
                        {f.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Emissions: CII exclusion */}
          <section aria-labelledby="cii-title" className={tintedSection}>
            <div className={`${container} ${sectionPad}`}>
              <CiiExclusion />
            </div>
          </section>

          {/* Product demos */}
          <section aria-labelledby="screens-title">
            <div className={`${container} ${sectionPad}`}>
              <ScreenTabs />
            </div>
          </section>

          {/* Compliance */}
          <section aria-labelledby="compliance-title" className={tintedSection}>
            <div className={`${container} ${sectionPad} flex flex-col gap-9`}>
              <SectionIntro title={complianceSection.title} titleId="compliance-title" titleClassName="max-w-[900px]" />
              <dl className="m-0 grid gap-8 md:grid-cols-3">
                {complianceSection.groups.map((g) => (
                  <div key={g.label} className="border-t-2 border-[#41C4E6] pt-3.5">
                    <dt className="text-[#4A6372]">{g.label}</dt>
                    <dd className={`${display.className} m-0 mt-1 text-[clamp(18px,2vw,23px)] font-semibold leading-[1.4] text-[#0B5E84]`}>
                      {g.standards}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* Who it's for */}
          <section aria-labelledby="roles-title">
            <div className={`${container} ${sectionPad} flex flex-col gap-12`}>
              <SectionIntro title={rolesSection.title} titleId="roles-title" titleClassName="max-w-[900px]" />
              <ul className="m-0 grid list-none grid-cols-1 gap-x-12 p-0 sm:grid-cols-2 lg:grid-cols-3">
                {roles.map((r) => (
                  <li key={r.name} className="flex flex-col gap-2 border-t border-[#DCE5EA] pb-[30px] pt-[26px]">
                    <h3 className={`${display.className} text-[23px] font-semibold leading-[1.25] text-[#0B5E84]`}>{r.name}</h3>
                    <p className="text-[17px] text-[#4A6372]">{r.line}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Call to action ("contactus" is where the navbar and footer buttons land) */}
          <section id="contactus" aria-labelledby="cta-title" className="scroll-mt-6 pb-[72px] md:pb-28">
            <div className={container}>
              <div className="flex flex-wrap items-end gap-8 overflow-hidden rounded-3xl border border-[#D3E7F0] bg-[linear-gradient(135deg,#E6F3F9_0%,#F3F9FB_100%)] px-6 pt-10 sm:px-16 sm:pt-[72px]">
                <div className="flex min-w-0 flex-[999_1_440px] flex-col gap-4 pb-10 sm:pb-[72px]">
                  <h2
                    id="cta-title"
                    className={`${display.className} text-[clamp(32px,4.2vw,56px)] font-bold leading-[1.04] tracking-[-0.025em]`}
                  >
                    {demoCta.title}
                  </h2>
                  <p className="text-lg text-[#3E5866] md:text-xl">{demoCta.text}</p>
                  <div className="flex flex-wrap items-center gap-x-[22px] gap-y-3.5 pt-3">
                    <a href={demoMailto} className={primaryButton}>
                      Book a demo
                    </a>
                    <p className="text-base text-[#3E5866]">
                      or{" "}
                      <a href={emailMailto} className={textLink}>
                        {CONTACT_DETAILS.email}
                      </a>{" "}
                      ·{" "}
                      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={textLink}>
                        WhatsApp
                      </a>
                    </p>
                  </div>
                </div>
                <div className="mx-auto self-end">
                  <PhoneDemo />
                </div>
              </div>
            </div>
          </section>
        </main>
      </MotionProvider>
      <Footer />
    </>
  );
}
