"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ClipboardList, Satellite, WifiOff } from "lucide-react";
import { body } from "@/components/site/fonts";
import { focusRing, pageScale } from "@/components/site/layout";
import SiteHeader from "@/components/site/SiteHeader";
import { ROUTES } from "@/utils/constants";

import "../../globals.css";

const highlights = [
  { icon: WifiOff, label: "Works offline at sea" },
  { icon: Satellite, label: "Ship-to-shore sync" },
  { icon: ClipboardList, label: "Full audit trail" },
];

function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Started here rather than with autoPlay, so visitors who prefer reduced motion keep the still picture.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // If the browser refuses to play, the still picture simply stays.
    videoRef.current?.play().catch(() => {});
  }, []);

  return (
    <>
      <SiteHeader />
      {/* The video and the section below it are two rounded cards on the navbar's pale blue */}
      <div className="flex flex-col gap-10 bg-[#E6F3F7] px-2.5 pb-1.5 lg:gap-12 lg:px-8 lg:pb-2.5">
        <section className="relative flex min-h-[calc(80svh+90px)] flex-col overflow-hidden rounded-b-[26px] px-3.5 lg:rounded-b-[36px] lg:px-[calc(5%-21.6px)]">
          {/* Background video; the still picture shows while it loads and when motion is reduced */}
          <div aria-hidden="true" className="absolute inset-0 z-0 bg-[#042A4A]">
            <video
              ref={videoRef}
              src="/home/hero-ship.mp4"
              poster="/home/hero-ship-poster.jpg"
              muted
              loop
              playsInline
              preload="auto"
              className="size-full object-cover object-[66%_0] md:object-[50%_0]"
            />
            {/* Darkens the water behind the text: from the top on phones, from the left on wide screens */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(4,42,74,0.8),rgba(4,42,74,0.7)_62%,transparent_82%)] md:bg-[linear-gradient(90deg,rgba(4,42,74,0.8),rgba(4,42,74,0.65)_52%,transparent_74%)]" />
          </div>

          {/* The top padding is the floating navbar (68px, 84px on wide screens) plus a gap; tablets centre the text in the
              space below the navbar instead. The section's side padding lines the text up with the navbar. */}
          <div
            className={`${pageScale} relative z-10 flex flex-1 flex-col pb-12 pt-[calc(68px+9svh)] md:justify-center md:pt-[116px] lg:justify-start lg:pt-[calc(84px+8svh)]`}
          >
            <h1 className="font-montserrat text-[28px] font-bold leading-tight text-white sm:text-[40px] sm:leading-tight lg:text-5xl lg:leading-tight">
              {/* The spaces keep the words apart for screen readers and search engines */}
              <span className="block">Unlock The Power of </span>
              <span className="block">Data-driven Ship </span>
              <span className="block">Management with </span>
              <Link
                href={ROUTES.aquapro}
                className={`mt-3 inline-block rounded text-[#31C4F5] decoration-[3px] underline-offset-8 hover:underline ${focusRing}`}
              >
                AQUAPRO
              </Link>
            </h1>
            <ul
              className={`${body.className} m-0 mt-8 flex list-none flex-col gap-x-7 gap-y-4 p-0 text-base font-semibold text-white [text-shadow:0_1px_6px_rgba(4,42,74,0.9)] sm:flex-row sm:flex-wrap lg:mt-12 lg:text-lg`}
            >
              {highlights.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="grid size-10 flex-none place-items-center rounded-full border border-[#31C4F5]/35 bg-[#114060] text-[#31C4F5]"
                  >
                    <Icon className="size-5" strokeWidth={1.8} />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="relative rounded-[26px] lg:rounded-[36px] bg-[#042A4A] pt-16 pb-16 lg:pt-[72px] lg:pb-20 px-5 lg:px-20 2xl:px-[88px] overflow-hidden flex flex-col lg:flex-col items-center">
          {/* Main Heading */}
          <h2 className="text-white text-2xl md:text-3xl font-bold font-montserrat leading-[1.2] text-center lg:text-left mb-10">
            <div className="flex flex-col items-center lg:items-start">
              <span>Enabling Vessel Management with AI</span>
              <span className="text-[#31C4F5] lg:pl-20">
                Powered Digital Innovation
              </span>
            </div>
          </h2>

          {/* Content Wrapper */}
          <div className="w-full flex flex-col lg:flex-row items-center lg:items-stretch gap-6 lg:gap-12">
            {/* Image Section */}
            <div className="w-full lg:w-1/2 flex justify-center lg:justify-start">
              <div
                className="w-full max-w-[679px] h-auto aspect-[679/388] rounded-[54.42px] bg-cover bg-center"
                style={{
                  backgroundImage: "url(/home/section-ship.webp)",
                }}
              />
            </div>

            {/* Text Section */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center text-center align-middle lg:text-left px-4 lg:px-8">
              <p className="text-[#D5E4EE] text-xl font-noto leading-relaxed">
                <span className="font-bold italic text-white">Aquanova</span>{" "}
                stands at the forefront of providing advanced software solutions
                tailored specifically for the maritime sector. Emphasizing
                efficiency, safety, and sustainability, we empower maritime
                enterprises to excel in today’s ever-changing environment.
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default Hero;
