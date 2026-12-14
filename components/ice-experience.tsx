"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Header } from "@/components/ice/header";
import { Hero } from "@/components/ice/hero";
import { ServiceStrip } from "@/components/ice/service-strip";
import { WhatWeDo } from "@/components/ice/what-we-do";
import { Portfolio, AIServiceCards, CreativeServices, Process, FAQ, ProductPromo, SocialPresence, Contact, Footer } from "@/components/ice/content-sections";

export default function IceExperience() {
  const [showMore, setShowMore] = useState(false);
  const revealMore = () => setShowMore(true);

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
      <SmoothScroll />
      <Header onReveal={revealMore} />
      <main>
        <Hero />
        <ServiceStrip />
        <WhatWeDo onReveal={revealMore} onToggle={toggleMore} expanded={showMore} />
        <AnimatePresence initial={false}>
          {showMore && (
            <motion.div
              key="expanded-details"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: .4 }}
            >
              <Portfolio />
              <AIServiceCards />
              <CreativeServices />
              <Process />
              <FAQ />
            </motion.div>
          )}
        </AnimatePresence>
        <ProductPromo />
        <SocialPresence />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
