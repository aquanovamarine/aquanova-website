"use client";
import { useEffect, useRef } from "react";
import SiteHeader from "@/components/site/SiteHeader";

import "../../globals.css";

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
      <div className="flex flex-col gap-1.5 bg-[#E6F3F7] p-1.5 lg:gap-2.5 lg:p-2.5">
        <section className="relative min-h-[calc(80vh+90px)] overflow-hidden rounded-[26px] lg:rounded-[36px]">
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
            <div className="absolute inset-0 bg-[linear-gradient(rgba(4,42,74,0.75),rgba(4,42,74,0.3)_45%,transparent_65%)] md:bg-[linear-gradient(90deg,rgba(4,42,74,0.75),rgba(4,42,74,0.4)_45%,transparent_70%)]" />
          </div>

          {/* The top padding leaves room for the floating navbar; the side padding lines the text up with it */}
          <div className="relative z-10 px-[18px] pt-[104px] lg:px-[calc(5vw-10px)] lg:pt-[calc(84px+6vh)]">
            <h1 className="max-w-[820px] font-montserrat text-[28px] font-bold leading-tight text-white sm:text-[40px] sm:leading-tight lg:text-5xl lg:leading-tight">
              Unlock The Power of Data-driven Ship Management with
              <span className="mt-3 block text-[#31C4F5]">AQUAPRO</span>
            </h1>
          </div>
        </section>

        <section className="relative rounded-[26px] lg:rounded-[36px] bg-[#042A4A] pt-16 pb-16 lg:pt-[72px] lg:pb-20 px-5 lg:px-20 2xl:px-[88px] overflow-hidden flex flex-col lg:flex-col items-center">
          {/* Main Heading */}
          <h2 className="text-white text-2xl md:text-3xl font-bold font-montserrat leading-[1.2] text-center lg:text-left mb-10">
            <div className="flex flex-col items-center lg:items-start">
              <span>Enabling Vessel Management with AI</span>
              <span className="text-[#31C4F5] lg:pl-20">Powered Digital Innovation</span>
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
                <span className="font-bold italic text-white">Aquanova</span> stands at
                the forefront of providing advanced software solutions tailored
                specifically for the maritime sector. Emphasizing efficiency,
                safety, and sustainability, we empower maritime enterprises to
                excel in today’s ever-changing environment.
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default Hero;
