import Link from "next/link";
import { focusRing } from "@/components/site/layout";
import { ROUTES } from "@/utils/constants";

export default function BackToAquapro({ className = "" }: { className?: string }) {
  return (
    <Link
      href={ROUTES.aquapro}
      className={`flex min-h-12 items-center justify-center gap-2.5 rounded-lg border border-[#B9CCD6] bg-white px-5 text-[15px] font-semibold text-[#0B5E84] transition-colors hover:border-[#0B5E84] hover:bg-[#F3F8FA] ${focusRing} ${className}`}
    >
      <span aria-hidden="true">←</span>
      Back to AquaPro
    </Link>
  );
}
