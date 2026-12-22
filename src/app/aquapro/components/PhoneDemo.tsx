import Image from "next/image";
import { display } from "@/components/site/fonts";
import motion from "./aquapro.module.css";
import { demoTitle } from "./styles";

const fields = [
  ["Event", "Noon at sea"],
  ["Average speed", "12.4 kn"],
  ["Distance", "298 nm"],
];

/** A report on a phone: saved while offline, then delivered once connected. Uses the workflow's loop. */
export default function PhoneDemo() {
  return (
    <div
      className={`${display.className} mx-auto w-[250px] rounded-t-[32px] border-8 border-b-0 border-[#BCD0D9] bg-[#F4F7FA] p-3.5 text-[13px] font-medium leading-[1.4]`}
    >
      <Image src="/aquapro/aquanova-logo-dark.webp" alt="" width={360} height={61} className="h-auto w-[92px]" />
      <p className={`${demoTitle} my-2 text-[15px]`}>Add Position Report</p>
      <div className="grid text-xs">
        <p aria-hidden="true" className={`${motion.before} col-start-1 row-start-1 rounded-md bg-[#FDF0BF] px-2.5 py-2 text-[#6B4A00]`}>
          <strong>Offline.</strong> Saved on board. Syncs when connected.
        </p>
        <p className={`${motion.after} col-start-1 row-start-1 rounded-md bg-[#D5F5E1] px-2.5 py-2 text-[#0F6535]`}>
          <strong>Connected.</strong> Report delivered to the office.
        </p>
      </div>
      <dl className="m-0">
        {fields.map(([label, value]) => (
          <div key={label} className="mt-[7px] rounded-md border border-[#D3E1E8] bg-white px-2.5 py-[7px]">
            <dt className="text-xs text-[#19697A]">{label}</dt>
            <dd className="m-0">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-xs text-[#4A6372]">Sample data</p>
    </div>
  );
}
