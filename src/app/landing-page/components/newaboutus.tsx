import Image from "next/image";
import { LifeBuoy, Radar, Ship } from "lucide-react";
import { body, display } from "@/components/site/fonts";
import { container, pageScale } from "@/components/site/layout";
import { SignalUnderline } from "./signalChart";

const points = [
  { icon: Ship, title: "Marine Engineering Heritage", text: "A team of senior marine engineers and technology leaders." },
  { icon: Radar, title: "Transformative Maritime Tech", text: "Voyage, maintenance, procurement and QHSE on one platform." },
  { icon: LifeBuoy, title: "Tailored to Your Fleet", text: "A 30-minute demonstration built around your vessels and processes." },
];

export default function AboutPage() {
  return (
    <section
      id="aboutUs"
      aria-labelledby="about-title"
      className={`${body.className} ${pageScale} scroll-mt-8 border-t border-[#DCE5EA] bg-white text-[#0B2F40]`}
    >
      <div className={`${container} grid items-center gap-x-[88px] gap-y-10 py-14 lg:grid-cols-[1fr_1.04fr] lg:py-24`}>
        {/* The ship photo on a pale panel, with the bridge photo over its corner */}
        <div className="relative mx-auto w-full max-w-[680px] pb-[6%] pl-[4.5%] pr-[3%]">
          <div aria-hidden="true" className="absolute bottom-[1.5%] left-0 top-[5%] w-[70%] rounded-[22px] bg-[#E3F1F8]" />
          <Image
            src="/home/about-ship.webp"
            alt="Container ship at sea"
            width={1170}
            height={936}
            className="relative aspect-[5/4] w-full rounded-[24px] object-cover [border-top-left-radius:24%_30%]"
          />
          <Image
            src="/home/about-bridge.webp"
            alt="Controls on a ship's bridge"
            width={417}
            height={453}
            className="absolute bottom-0 right-0 box-content aspect-[139/151] w-[35%] rounded-b-[22px] border-[5px] border-white object-cover shadow-[0_16px_34px_-14px_rgba(4,30,50,0.45)] [border-top-left-radius:50%_46%] [border-top-right-radius:50%_46%] md:border-8"
          />
        </div>

        <div>
          <h2
            id="about-title"
            className={`${display.className} inline-block text-[clamp(36px,4.2vw,60px)] font-extrabold leading-none tracking-[-0.035em]`}
          >
            About us
            <SignalUnderline />
          </h2>
          <h3 className={`${display.className} mt-6 text-[clamp(24px,2.3vw,33px)] font-bold leading-[1.2] tracking-[-0.02em] text-[#0B5E84]`}>
            Engineered for the Realities of Maritime Operations
          </h3>
          <p className="mt-4 max-w-[36em] text-base leading-relaxed text-[#3E5866] lg:text-lg lg:leading-relaxed">
            At AquaNova, our team of senior marine engineers and technology leaders is devoted to tackling the unique &
            unmitigated challenges of the maritime industry. With our deep understanding of maritime demands, we leverage
            technology to craft transformative solutions for maritime operations.
          </p>
          <ul className="m-0 mt-4 list-none divide-y divide-[#DCE5EA] p-0">
            {points.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-center gap-[18px] py-[18px]">
                <Icon aria-hidden="true" strokeWidth={1.6} className="size-[34px] flex-none text-[#0B6FA8]" />
                <div>
                  <h4 className={`${display.className} text-lg font-semibold leading-snug`}>{title}</h4>
                  <p className="text-base text-[#3E5866]">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
