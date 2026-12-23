import type { ReactNode } from "react";
import Image from "next/image";
import { display } from "@/components/site/fonts";

const menu = ["Dashboard", "Maintenance", "Certifications", "Procurement", "Voyage", "QHSE", "Configuration", "Account"];

type Props = {
  /** Shown at the top left in place of the Aquanova logo. */
  title?: string;
  /** Vessel shown at the top right. */
  vessel: string;
  children: ReactNode;
};

/** The AquaPro window drawn around each product demo. */
export default function AppFrame({ title, vessel, children }: Props) {
  return (
    <div
      className={`${display.className} overflow-hidden rounded-2xl border border-[#D3E1E8] bg-[#F4F7FA] text-sm leading-[1.4] shadow-[0_24px_60px_rgba(12,48,62,0.12)]`}
    >
      <div className="flex items-center justify-between gap-3.5 bg-[#E6F2F8] px-3.5 py-2.5 sm:px-5 sm:py-3">
        {title ? (
          <p className="text-base font-semibold text-[#19697A]">{title}</p>
        ) : (
          <Image src="/aquapro/aquanova-logo-dark.webp" alt="" width={360} height={61} className="h-auto w-32" />
        )}
        <span className="rounded-md border border-[#B9CCD6] bg-white px-3 py-1 text-[13px]">{vessel}</span>
      </div>
      <div
        aria-hidden="true"
        className="flex gap-[30px] overflow-hidden whitespace-nowrap border-b border-[#D3E1E8] bg-white px-5 py-[11px] text-[13px] font-medium"
      >
        {menu.map((item) => (
          <span key={item} className="flex-none">
            {item}
          </span>
        ))}
      </div>
      {children}
    </div>
  );
}
