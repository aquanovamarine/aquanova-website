import type { Metadata } from "next";
import Footer from "@/app/landing-page/components/footer";
import { body, display } from "@/components/site/fonts";
import { container, focusRing, pageScale, wideMargin } from "@/components/site/layout";
import SiteHeader from "@/components/site/SiteHeader";
import { ROUTES } from "@/utils/constants";
import BackToAquapro from "../components/BackToAquapro";
import FeatureNav from "../components/FeatureNav";
import { featureAnchor } from "../components/styles";
import { cta, featureGroups } from "../content";
import { absoluteUrl, demoGmailUrl } from "../links";

const pageUrl = absoluteUrl(ROUTES.aquaproFeatures);

export const metadata: Metadata = {
  title: "AquaPro Full Feature List | Aquanova",
  description:
    "Every AquaPro feature, grouped by area: voyage reporting, emissions, planned maintenance, spares, procurement, QHSE, certificates and fleet setup.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "AquaPro full feature list",
    description: "Every AquaPro feature, grouped by area.",
    url: pageUrl,
    siteName: "Aquanova",
    type: "website",
  },
};

// Only what the menu needs, so the full feature list isn't sent to the browser twice.
const sections = featureGroups.map(({ id, title }) => ({ id, title }));

export default function AquaproFeaturesPage() {
  return (
    <>
      <SiteHeader />

      <main className={`${body.className} ${pageScale} bg-white text-base leading-[1.55] text-[#0B2F40]`}>
        {/* Sits above the menu bar, whose white backing would otherwise show over it */}
        <section className="relative z-[31] bg-[#0B253A] text-white">
          <div className={`${container} flex flex-col gap-4 pb-14 pt-[112px] lg:pt-[136px]`}>
            <h1 className={`${display.className} text-[clamp(32px,4vw,48px)] font-bold leading-[1.1]`}>
              AquaPro full feature list
            </h1>
            <p className="max-w-[640px] text-lg text-[#C5D6DF]">Every feature, grouped by area. One line per capability.</p>
          </div>
        </section>

        <div className={`lg:flex lg:items-start lg:gap-12 lg:pb-24 lg:pt-14 ${wideMargin}`}>
          <FeatureNav sections={sections} />

          <div className="flex min-w-0 flex-1 flex-col gap-14 px-6 pb-16 pt-10 lg:p-0">
            {featureGroups.map((g) => (
              <section
                key={g.id}
                id={g.id}
                aria-labelledby={`${g.id}-title`}
                tabIndex={-1}
                className={`flex flex-col gap-4 outline-none ${featureAnchor}`}
              >
                <h2 id={`${g.id}-title`} className={`${display.className} text-2xl font-bold`}>
                  {g.title}
                </h2>
                <div className="overflow-x-auto rounded-xl border border-[#DCE5EA]">
                  <table className="w-full border-collapse text-[14px] sm:text-[15px]">
                    <thead className="bg-[#F4F7F9] text-xs uppercase tracking-[0.08em] text-[#4A6372]">
                      <tr>
                        <th scope="col" className="w-[38%] px-4 py-3.5 text-left font-semibold sm:w-[32%] sm:px-5">
                          Feature
                        </th>
                        <th scope="col" className="px-4 py-3.5 text-left font-semibold sm:px-5">
                          What it does
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {g.rows.map(([feature, what]) => (
                        <tr key={feature} className="border-t border-[#E6EDF1]">
                          <th scope="row" className="px-4 py-3.5 text-left align-top font-semibold sm:px-5">
                            {feature}
                          </th>
                          <td className="px-4 py-3.5 align-top text-[#3E5866] sm:px-5">{what}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            ))}

            <div
              id="contactus"
              className={`flex flex-wrap items-center justify-between gap-6 rounded-[14px] bg-[#072433] px-9 py-10 text-white ${featureAnchor}`}
            >
              <div className="flex flex-[1_1_320px] flex-col gap-2">
                <h2 className={`${display.className} text-[26px] font-bold`}>{cta.title}</h2>
                <p className="text-[#C5D6DF]">{cta.text}</p>
              </div>
              <a
                href={demoGmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-12 items-center rounded-lg bg-[#31C4F5] px-7 font-semibold text-[#072433] hover:bg-[#7ED8F8] ${focusRing}`}
              >
                Book a demo
              </a>
            </div>

            <BackToAquapro className="lg:hidden" />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
