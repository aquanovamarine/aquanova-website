import { workOrder } from "../../content";
import motion from "../aquapro.module.css";
import { demoCard, demoTitle, startAt } from "../styles";
import { DemoFields, DemoHeader } from "./DemoParts";

// `at` is when the step's bar fills, in seconds; the last step is still to come.
const stages: { name: string; at?: number }[] = [
  { name: "Due", at: 0.2 },
  { name: "In progress", at: 0.8 },
  { name: "Completed", at: 3.8 },
  { name: "Signed off" },
];

export default function WorkOrder() {
  return (
    <>
      <DemoHeader title="Work Order WO-26-0412" status="Ready for sign-off" statusAt={4.4}>
        <strong className="font-semibold">Component:</strong> ME Fuel Injection Pump No. 3
      </DemoHeader>
      <div className={demoCard}>
        <ol className="m-0 grid list-none grid-cols-2 gap-x-2 gap-y-3 p-0 sm:grid-cols-4 text-[13px] font-semibold">
          {stages.map((s) => (
            <li key={s.name} className={s.at === undefined ? "text-[#4A6372]" : "text-[#19697A]"}>
              <span aria-hidden="true" className="mb-[9px] block h-1 bg-[#D3E1E8]">
                {s.at !== undefined && <span style={startAt(s.at)} className={`${motion.grow} block h-full bg-[#19697A]`} />}
              </span>
              {s.name}
            </li>
          ))}
        </ol>
      </div>
      <DemoFields fields={workOrder.fields} />
      <div className={demoCard}>
        <p className={`${demoTitle} mb-2.5 text-[15px]`}>Checklist</p>
        <ul className="m-0 list-none p-0">
          {workOrder.checklist.map((task, i) => (
            <li key={task} className="flex items-center gap-[11px] py-[7px]">
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-5 flex-none">
                <rect x="1" y="1" width="18" height="18" rx="4" fill="#fff" stroke="#7f9aa6" strokeWidth="1.5" />
                <path
                  style={startAt(1.3 + i * 0.5)}
                  className={motion.draw}
                  d="m5 10 4 4 7-8"
                  stroke="#19697a"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {task}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
