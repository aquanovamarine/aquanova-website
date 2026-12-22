import { display } from "@/components/site/fonts";
import { workflow } from "../content";
import motion from "./aquapro.module.css";
import SectionIntro from "./SectionIntro";
import ShipScene from "./ShipScene";
import { lead, startAt } from "./styles";

const loopSeconds = 16;

/** The ship-to-shore scene above its four steps: dark on board, white ashore, lit up in time with it. */
export default function HowItWorks() {
  const { steps } = workflow;

  return (
    <>
      <SectionIntro title={workflow.title} titleId="how-title" titleClassName="max-w-[900px]">
        <p className={lead}>{workflow.text}</p>
      </SectionIntro>
      <div className="mt-9 overflow-hidden rounded-[20px] border border-[#D3E1E8] bg-white lg:bg-[linear-gradient(90deg,#0A2634_50%,#FFFFFF_50%)]">
        <ShipScene label={workflow.sceneAlt} />
        <ol className="m-0 grid list-none p-0 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => {
            const onBoard = i < 2;
            return (
              <li key={s.title} className={`px-[26px] pb-[30px] pt-[26px] ${onBoard ? "bg-[#0A2634] text-white" : "bg-white"}`}>
                <span
                  // A negative start puts each step a quarter of the loop after the one before.
                  style={startAt(i === 0 ? 0 : (i / steps.length) * loopSeconds - loopSeconds)}
                  className={`${display.className} ${motion.stepNumber} mb-3.5 grid size-10 place-items-center rounded-full border-2 text-[15px] font-bold ${
                    onBoard ? "border-[#41C4E6] text-[#41C4E6]" : "border-[#136281] text-[#136281]"
                  }`}
                >
                  {i + 1}
                </span>
                <h3 className={`${display.className} text-[19px] font-semibold leading-[1.3]`}>{s.title}</h3>
                <p className={`mb-4 mt-2 ${onBoard ? "text-[#B9D0DA]" : "text-[#4A6372]"}`}>{s.text}</p>
                {s.status && (
                  <p className="inline-grid rounded-lg bg-white/[0.08] px-3 py-2 text-sm font-semibold">
                    {s.status.before && (
                      <span aria-hidden="true" className={`${motion.before} col-start-1 row-start-1 text-[#FFCE7A]`}>
                        {s.status.before}
                      </span>
                    )}
                    <span className={`col-start-1 row-start-1 ${s.status.before ? `${motion.after} text-[#7FE3B0]` : ""}`}>
                      {s.status.after}
                    </span>
                  </p>
                )}
                {s.tags && (
                  <ul className="flex flex-wrap gap-1.5 text-sm font-medium">
                    {s.tags.map((tag) => (
                      <li key={tag} className="rounded-full bg-[#EBF4FB] px-[11px] py-1">
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
}
