// In your Home component or wherever you need the navbar
"use client";
import { useLayoutEffect } from "react";
import ProductShowcase from "@/app/landing-page/components/product";
import Hero from "./landing-page/components/hero";

import Feature2 from "./landing-page/components/feature2";

import Contact from "./landing-page/components/contact";
import SecurityAndBackup from "./landing-page/components/securityAndBackup";
import Footer from "./landing-page/components/footer";
import Newfeat from "./landing-page/components/newfeat";

import AboutPage from "./landing-page/components/newaboutus";
import WhyAquanova from "./landing-page/components/whyAquanova";

export default function Home() {
  useLayoutEffect(() => {
    // Reset scroll position to top on refresh, unless the link points to a section (e.g. /#product)
    if (!window.location.hash) window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <Hero />
      <ProductShowcase />
      <Newfeat />
      <Feature2 />
      <WhyAquanova />
      <AboutPage />
      <Contact />

      <SecurityAndBackup />
      <Footer />
    </>
  );
}
