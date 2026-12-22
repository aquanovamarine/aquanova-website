import type { ReactNode } from "react";
import motion from "../aquapro.module.css";
import { demoCard, demoTitle, startAt } from "../styles";

type HeaderProps = {
  title: string;
  /** Green status that appears once the demo has played. */
  status: string;
  statusAt: number;
  /** Line under the title, e.g. the voyage or component. */
  children: ReactNode;
};

export function DemoHeader({ title, status, statusAt, children }: HeaderProps) {
  return (
    <div className={demoCard}>
      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2.5">
        <p className={`${demoTitle} text-[22px] leading-[1.3]`}>{title}</p>
        <span
          style={startAt(statusAt)}
          className={`${motion.pop} rounded-[7px] bg-[#13703A] px-3.5 py-2 text-[13px] font-semibold text-white`}
        >
          {status}
        </span>
      </div>
      <p className="mt-2 text-[13px] text-[#19697A]">{children}</p>
    </div>
  );
}

/** Read-only form whose values are typed in one after another. */
export function DemoFields({ fields }: { fields: [label: string, value: string][] }) {
  return (
    <dl className={`${demoCard} m-0 grid grid-cols-2 gap-3 lg:grid-cols-4`}>
      {fields.map(([label, value], i) => (
        <div key={label} className="flex min-w-0 flex-col justify-end">
          <dt className="text-[12.5px] font-semibold text-[#19697A]">{label}</dt>
          <dd className="m-0 mt-1 rounded-md border border-[#B9CCD6] bg-[#F7FAFC] px-[11px] py-[9px] font-medium">
            <span style={startAt(0.2 + i * 0.28)} className={`${motion.type} inline-block`}>
              {value}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
