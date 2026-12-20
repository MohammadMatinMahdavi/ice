"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/ice/header";
import { Hero } from "@/components/ice/hero";
import { ServiceStrip } from "@/components/ice/service-strip";
import { WhatWeDo } from "@/components/ice/what-we-do";
import { Portfolio, AiServiceCards, CreativeServices, Process, FAQ, ProductPromo, SocialPresence, Contact, Footer } from "@/components/ice/content-sections";

export default function IceExperience() {
  const [showMore, setShowMore] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoaderFading, setIsLoaderFading] = useState(false);
  const revealMore = () => setShowMore(true);

  useEffect(() => {
    let active = true;
    const loadImage = (url: string, retries = 2): Promise<void> => new Promise((resolve) => {
      const attempt = (remaining: number) => {
        const image = new window.Image();
        image.decoding = "async";
        image.onload = () => {
          if (typeof image.decode === "function") {
            image.decode().catch(() => undefined).finally(resolve);
          } else resolve();
        };
        image.onerror = () => {
          if (remaining > 0) window.setTimeout(() => attempt(remaining - 1), 350);
          else resolve();
        };
        image.src = url;
        if (image.complete && image.naturalWidth > 0) resolve();
      };
      attempt(retries);
    });
    const loadAllImages = async () => {
      const [homepageResponse, brandResponse] = await Promise.all([
        fetch("/api/homepage-images").catch(() => null),
        fetch("/api/brand-assets").catch(() => null),
      ]);
      const homepageRows = homepageResponse?.ok ? await homepageResponse.json().catch(() => []) : [];
      const brandRows = brandResponse?.ok ? await brandResponse.json().catch(() => []) : [];
      const urls = [
        ...(Array.isArray(homepageRows) ? homepageRows.map((row) => row.image_url) : []),
        ...(Array.isArray(brandRows) ? brandRows.map((row) => row.image_url) : []),
      ].filter((url): url is string => typeof url === "string" && url.length > 0);
      // A small concurrency limit avoids a burst of simultaneous image requests.
      for (let index = 0; index < urls.length; index += 4) {
        await Promise.all(urls.slice(index, index + 4).map((url) => loadImage(url)));
      }
    };
    const minimum = new Promise((resolve) => window.setTimeout(resolve, 650));
    Promise.all([minimum, document.fonts?.ready ?? Promise.resolve(), loadAllImages()])
      .then(() => {
        if (!active) return;
        setIsLoaderFading(true);
        window.setTimeout(() => { if (active) setIsLoading(false); }, 320);
      })
      .catch(() => {
        if (!active) return;
        setIsLoaderFading(true);
        window.setTimeout(() => { if (active) setIsLoading(false); }, 320);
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
      {isLoading && <div className={"plixo-loader" + (isLoaderFading ? " is-leaving" : "")} role="status" aria-live="polite"><div className="plixo-loader-spinner" aria-hidden="true"><span /><span /><span /></div><strong>در حال آماده‌سازی تجربه شما</strong><span>لطفاً چند لحظه شکیبا باشید</span><i /></div>}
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
