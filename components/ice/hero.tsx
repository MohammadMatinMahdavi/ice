"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownLeft } from "lucide-react";

const channels = [
  { key: "instagram", name: "اینستاگرام", href: "https://www.instagram.com/plixo.ir/", tone: "instagram", handle: "@plixo.ir" },
  { key: "telegram", name: "تلگرام", href: "https://t.me/plixo_ir", tone: "telegram", handle: "@plixo_ir" },
];


export function Hero() {
  const reduced = useReducedMotion();
  const [brandAssets, setBrandAssets] = useState<Record<string, string>>({});
  useEffect(() => {
    fetch("/api/brand-assets").then((response) => response.ok ? response.json() : []).then((rows) => {
      if (!Array.isArray(rows)) return;
      setBrandAssets(Object.fromEntries(rows.filter((row) => row.image_url).map((row) => [row.key, row.image_url])));
    }).catch(() => undefined);
  }, []);
  return <section className="hm-hero hm-hero-centered" id="home">
    <div className="hm-hero-noise" aria-hidden="true" />
    <div className="hm-hero-glow hm-hero-glow-a" aria-hidden="true" />
    <div className="hm-hero-glow hm-hero-glow-b" aria-hidden="true" />
    {!reduced && <div className="hm-hero-grid" aria-hidden="true"><i /><i /><i /><i /><i /></div>}
    <div className="container hm-hero-inner">
      <motion.div className="hm-hero-copy hm-hero-copy-centered" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75, ease: [.22, 1, .36, 1] }}>
        <span className="eyebrow"><span className="eyebrow-mark" /> PLIXO CREATIVE STUDIO · AI POWERED</span>
        <h1>ایده‌های بزرگ،<br /><span className="gradient-type">تجربه‌های ماندگار</span></h1>
        <p className="hm-hero-subtitle">از تصویر و ویدیو تا برندینگ و سیستم‌های هوشمند؛ برای رشد کسب‌وکارت، راه‌حل خلاق می‌سازیم.</p>
        <div className="hm-hero-capabilities"><span>VISUALS</span><i /> <span>VIDEO</span><i /> <span>BRANDING</span><i /> <span>AI SYSTEMS</span></div>
        <div className="hm-social-primary" aria-label="ارتباط با Plixo">
          {channels.map((channel) => <a className={"hm-social-primary-card " + channel.tone} href={channel.href} target="_blank" rel="noreferrer" key={channel.tone}>
            <span className={"hm-social-primary-logo " + channel.tone}>{brandAssets[channel.key] ? <img src={brandAssets[channel.key]} alt="" /> : <span aria-hidden="true">{channel.name.slice(0,1)}</span>}</span>
            <span className="hm-social-primary-copy"><b>گفت‌وگو در {channel.name}</b><small dir="ltr">{channel.handle}</small></span>
            
          </a>)}
        </div>
        <span className="hm-hero-microcopy">برای ارتباط مستقیم، از مسیر دلخواه خود با ما در تماس باشید.</span>
      </motion.div>
    </div>
    <div className="container hm-hero-bottom">
      <span><i /> OPEN FOR SELECT PROJECTS</span>
      <a href="#services">کشف دنیای Plixo <ArrowDownLeft size={14} /></a>
      <span>CREATIVE × AI × DIGITAL</span>
    </div>
  </section>;
}
