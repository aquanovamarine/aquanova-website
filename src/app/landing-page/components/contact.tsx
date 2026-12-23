import { Mail } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { gmailUrl, whatsappUrl } from "@/app/aquapro/links";
import { body, display } from "@/components/site/fonts";
import { focusRing, pageScale } from "@/components/site/layout";
import { CONTACT_DETAILS } from "@/utils/constants";

const ways = [
  {
    href: whatsappUrl,
    icon: <FaWhatsapp aria-hidden="true" className="size-[26px]" />,
    iconColour: "bg-[#E4F6E9] text-[#1DA851]",
    value: CONTACT_DETAILS.whatsappNumber,
    label: "WhatsApp",
    action: "Chat on WhatsApp",
  },
  {
    href: gmailUrl,
    icon: <Mail aria-hidden="true" className="size-[26px]" />,
    iconColour: "bg-[#FDEBE4] text-[#C84319]",
    value: CONTACT_DETAILS.email,
    label: "Email",
    action: "Email our team",
  },
];

export default function Contact() {
  return (
    <section
      id="contactus"
      aria-labelledby="contact-title"
      className={`${body.className} ${pageScale} scroll-mt-8 border-t border-[#DCE5EA] bg-[#F1F6FA] px-6 py-14 text-center text-[#0B2F40] lg:pb-24 lg:pt-20`}
    >
      <p className="text-[15px] font-semibold tracking-[0.06em] text-[#0B5E84]">GET IN TOUCH</p>
      <h2
        id="contact-title"
        className={`${display.className} mt-3 text-[clamp(26px,2.9vw,42px)] font-bold leading-[1.14] tracking-[-0.025em]`}
      >
        Get in Touch with Us.
        <br />
        We’re Here to Assist You.
      </h2>
      <p className="mt-3.5 text-base text-[#3E5866] lg:text-lg">Speak with our team about your vessels and processes.</p>
      <ul className="m-0 mx-auto mt-9 grid max-w-[800px] list-none gap-3.5 p-0 text-left md:grid-cols-2 md:gap-5">
        {ways.map((w) => (
          <li key={w.label}>
            <a
              href={w.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex h-full gap-3 rounded-[14px] border border-[#D7E3EA] bg-white p-[18px] transition-colors hover:border-[#0B5E84] lg:gap-4 lg:p-6 ${focusRing}`}
            >
              <span className={`grid size-[46px] flex-none place-items-center rounded-xl ${w.iconColour}`}>{w.icon}</span>
              <span className="min-w-0">
                <span className="block text-[16.5px] font-semibold leading-snug [overflow-wrap:anywhere] lg:text-lg">{w.value}</span>
                <span className="block text-[15px] text-[#4A6372]">{w.label}</span>
                <span className="mt-3 block font-semibold text-[#0B5E84] group-hover:underline">{w.action} →</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
