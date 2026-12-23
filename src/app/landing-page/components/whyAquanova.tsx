import { ClipboardCheck, Copy, Layers, WifiOff } from "lucide-react";
import { body, display } from "@/components/site/fonts";
import { focusRing, pageScale } from "@/components/site/layout";
import SignalChart, { SignalUnderline } from "./signalChart";

// Why a client should choose us: rounded blocks with the tagline and its drawing, then four problems and what AquaPro does about them.
const problems = [
  {
    icon: WifiOff,
    title: "No signal in mid-ocean",
    text: "Crew keep working. Reports are saved on board and reach the office when the connection returns.",
  },
  { icon: Copy, title: "The same data typed twice", text: "Work recorded on board is visible to the office without re-entry." },
  {
    icon: Layers,
    title: "A different tool for every department",
    text: "Voyage, maintenance, procurement and QHSE share the same vessel, component and user data.",
  },
  {
    icon: ClipboardCheck,
    title: "A rush before every inspection",
    text: "Emissions, inspection and audit records are ready for review on request.",
  },
];

export default function WhyAquanova() {
  return (
    <section aria-labelledby="why-title" className={`${body.className} ${pageScale} bg-white text-[#0B2F40]`}>
      {/* 1228px leaves the blocks 1180px wide */}
      <div className="mx-auto max-w-[1228px] px-4 pb-14 pt-12 md:px-6 lg:pb-[88px] lg:pt-[72px]">
        <div className="mb-8 text-center lg:mb-[52px]">
          <h2
            id="why-title"
            className={`${display.className} inline-block text-[clamp(36px,5vw,72px)] font-extrabold leading-none tracking-[-0.035em]`}
          >
            Why choose us?
            <SignalUnderline />
          </h2>
        </div>

        <div className="rounded-[26px] bg-[#042A4A] px-5 pb-6 pt-8 text-white md:p-10 lg:rounded-[36px] lg:px-14 lg:pb-12 lg:pt-14">
          <div className="grid items-end gap-x-16 gap-y-4 lg:grid-cols-[1.45fr_1fr]">
            <h3
              className={`${display.className} [text-wrap:balance] text-[clamp(32px,4vw,56px)] font-bold leading-[1.06] tracking-[-0.025em]`}
            >
              When the signal drops, the work goes on.
            </h3>
            <p className="max-w-[34em] text-base leading-relaxed text-[#D5E6F3] lg:pb-1 lg:text-lg lg:leading-relaxed">
              AquaPro comes from a team of senior marine engineers and technology leaders. It keeps working at sea, with or
              without a connection.
            </p>
          </div>
          <SignalChart />
        </div>

        <div className="mt-3 grid gap-3 md:mt-5 md:gap-5 lg:grid-cols-[1fr_2.1fr]">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[22px] bg-[#D9EEF8] px-6 py-7 md:rounded-[28px] md:p-8 lg:py-9">
            <h3 className={`${display.className} text-[26px] font-bold leading-[1.14] tracking-[-0.02em] lg:text-[32px]`}>
              Four everyday problems, solved in one platform
            </h3>
            <a
              href="#contactus"
              className={`inline-flex min-h-14 items-center rounded-full bg-[#C84319] px-7 text-[17px] font-semibold text-white transition-colors hover:bg-[#A93714] ${focusRing}`}
            >
              Talk to Sales
            </a>
          </div>
          <ul className="m-0 grid list-none gap-3 p-0 md:grid-cols-2 md:gap-5">
            {problems.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-[20px] bg-[#F1F6FA] p-[22px] md:rounded-3xl md:p-7">
                <Icon aria-hidden="true" strokeWidth={1.8} className="size-[30px] text-[#0B6FA8]" />
                <h4 className={`${display.className} mt-4 text-[19px] font-semibold leading-[1.3] text-[#0B5E84]`}>{title}</h4>
                <p className="mt-2 text-base leading-relaxed text-[#3E5866]">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
