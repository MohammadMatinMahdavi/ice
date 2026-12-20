"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/ice/header";
import { Hero } from "@/components/ice/hero";
import { ServiceStrip } from "@/components/ice/service-strip";
import { WhatWeDo } from "@/components/ice/what-we-do";
import { Portfolio, AIServiceCards, CreativeServices, Process, FAQ, ProductPromo, SocialPresence, Contact, Footer } from "@/components/ice/content-sections";

export default function IceExperience() {
  const [showMore, setShowMore] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const revealMore = () => setShowMore(true);

  useEffect(() => {
    let active = true;
    const minimum = new Promise((resolve) => window.setTimeout(resolve, 1100));
    const assets = Promise.all([
      document.fonts?.ready ?? Promise.resolve(),
      new Promise<void>((resolve) => {
        if (document.readyState === "complete") return resolve();
        window.addEventListener("load", () => resolve(), { once: true });
      }),
    ]);
    const safety = new Promise((resolve) => window.setTimeout(resolve, 3200));
    Promise.race([Promise.all([minimum, assets]), safety]).then(() => {
      if (active) setIsLoading(false);
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const section = new URLSearchParams(window.location.search).get("section");
    if (!section) return;
    setShowMore(true);
    window.setTimeout(() => {
      document.getElementById(section)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 350);
  }, []);
  const toggleMore = () => {
    if (!showMore) {
      setShowMore(true);
      window.setTimeout(() => {
        document.querySelector("#portfolio")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 220);
    } else {
      setShowMore(false);
    }
  };

  return (
    <>
      {isLoading && <div className="plixo-loader" role="status" aria-live="polite"><div className="plixo-loader-mark">✳</div><strong>PLIXO</strong><span>CREATIVE STUDIO</span><i /></div>}
      <Header onReveal={revealMore} />
      <main>
        <Hero />
        <ServiceStrip />
        <WhatWeDo onReveal={revealMore} onToggle={toggleMore} expanded={showMore} />
        {showMore && (
          <>
            <Portfolio />
            <AIServiceCards />
            <CreativeServices />
            <Process />
            <FAQ />
          </>
        )}
        <ProductPromo />
        <SocialPresence />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
