"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownLeft, ArrowUpLeft } from "lucide-react";

const channels = [
  { name: "ایتا", label: "EITAA", href: "https://eitaa.com/plixo_ir", tone: "eitaa" },
  { name: "تلگرام", label: "TELEGRAM", href: "https://t.me/plixo_ir", tone: "telegram" },
];

function ChannelLogo({ tone }: { tone: string }) {
  if (tone === "telegram") return <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="currentColor" opacity=".16"/><path d="M36.8 13.2 31.7 36c-.4 1.6-1.4 2-2.8 1.2l-7.7-5.7-3.7 3.6c-.4.4-.8.8-1.6.8l.6-7.9 14.4-13c.6-.6-.1-.9-.9-.4L12.2 26.1l-7.6-2.4c-1.7-.5-1.7-1.7.4-2.5l29.6-11.4c1.4-.5 2.6.3 2.2 3.4Z" fill="currentColor"/></svg>;
  return <svg viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="5" width="38" height="38" rx="13" fill="currentColor" opacity=".17"/><path d="M14 15h20a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H23l-7 4v-4h-2a3 3 0 0 1-3-3V18a3 3 0 0 1 3-3Z" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round"/><path d="M17 23h14M17 28h9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/></svg>;
}

export function Hero() {
  const reduced = useReducedMotion();
  return <section className="hm-hero hm-hero-centered" id="home">
    <div className="hm-hero-noise" aria-hidden="true" />
    <div className="hm-hero-glow hm-hero-glow-a" aria-hidden="true" />
    <div className="hm-hero-glow hm-hero-glow-b" aria-hidden="true" />
    {!reduced && <div className="hm-hero-grid" aria-hidden="true"><i /><i /><i /><i /><i /></div>}
    <div className="container hm-hero-inner">
      <motion.div className="hm-hero-copy hm-hero-copy-centered" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75, ease: [.22, 1, .36, 1] }}>
        <span className="eyebrow"><span className="eyebrow-mark" /> PLIXO CREATIVE STUDIO · AI POWERED</span>
        <h1>ایده‌های بزرگ،<br /><span className="gradient-type">تجربه‌های ماندگار.</span></h1>
        <p className="hm-hero-subtitle">از تصویر و ویدیو تا برندینگ و سیستم‌های هوشمند؛ برای رشد کسب‌وکارت، راه‌حل خلاق می‌سازیم.</p>
        <div className="hm-hero-capabilities"><span>VISUALS</span><i /> <span>VIDEO</span><i /> <span>BRANDING</span><i /> <span>AI SYSTEMS</span></div>
        <div className="hm-social-primary" aria-label="ارتباط با Plixo">
          {channels.map((channel) => <a className={"hm-social-primary-card " + channel.tone} href={channel.href} target="_blank" rel="noreferrer" key={channel.tone}>
            <span className="hm-social-primary-logo"><ChannelLogo tone={channel.tone} /></span>
            <span className="hm-social-primary-copy"><small>{channel.label} · PLIXO_IR</small><b>گفت‌وگو در {channel.name}</b></span>
            <ArrowUpLeft className="hm-social-primary-arrow" size={20} />
          </a>)}
        </div>
        <span className="hm-hero-microcopy">در پیام‌رسان دلخواهت به ما پیام بده؛ پاسخ‌گوی تو هستیم.</span>
      </motion.div>
    </div>
    <div className="container hm-hero-bottom">
      <span><i /> OPEN FOR SELECT PROJECTS</span>
      <a href="#services">کشف دنیای Plixo <ArrowDownLeft size={14} /></a>
      <span>CREATIVE × AI × DIGITAL</span>
    </div>
  </section>;
}
