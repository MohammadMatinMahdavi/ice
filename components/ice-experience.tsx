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
  const [isLoaderFading, setIsLoaderFading] = useState(false);
  const revealMore = () => setShowMore(true);

  useEffect(() => {
    let active = true;
    const minimum = new Promise((resolve) => window.setTimeout(resolve, 1100));
    const serviceImages = fetch("/api/homepage-images")
      .then((response) => response.ok ? response.json() : [])
      .then(async (rows) => {
        if (!Array.isArray(rows)) return;
        const urls = rows
          .filter((row) => row.section === "service" && row.image_url)
          .slice(0, 4)
          .map((row) => row.image_url as string);
        await Promise.all(urls.map((url) => new Promise<void>((resolve) => {
          const image = new window.Image();
          image.onload = () => resolve();
          image.onerror = () => resolve();
          image.src = url;
          if (image.complete) resolve();
        })));
      })
      .catch(() => undefined);
    const logoReady = new Promise<void>((resolve) => {\n      const logo = new window.Image();\n      logo.onload = () => resolve();\n      logo.onerror = () => resolve();\n      logo.src = "/api/homepage-images/file/brand/plixo-logo.png";\n      if (logo.complete) resolve();\n    });\n    const assets = Promise.all([document.fonts?.ready ?? Promise.resolve(), serviceImages, logoReady]);
    const safety = new Promise((resolve) => window.setTimeout(resolve, 3800));
    Promise.race([Promise.all([minimum, assets]), safety]).then(() => {
      if (active) {
        setIsLoaderFading(true);
        window.setTimeout(() => { if (active) setIsLoading(false); }, 450);
      }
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
      window.setTimeout(() => {
        document.querySelector("#services")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
    }
  };

  return (
    <>
      {isLoading && <div className={"plixo-loader" + (isLoaderFading ? " is-leaving" : "")} role="status" aria-live="polite"><div className="plixo-loader-brand"><img className="plixo-loader-mark" src="/api/homepage-images/file/brand/plixo-logo.png" alt="Plixo" width={132} height={132} /></div><strong>PLIXO</strong><span>CREATIVE STUDIO</span><i /></div>}
      <Header onReveal={revealMore} />
      <main>
        <Hero />
        <ServiceStrip />
        <WhatWeDo onReveal={revealMore} onToggle={toggleMore} expanded={showMore} />
        {showMore && (
          <div className="hm-expanded-content">
            <Portfolio />
            <AIServiceCards />
            <CreativeServices />
            <Process />
            <FAQ />
          </div>
        )}
        <ProductPromo />
        <SocialPresence />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
