"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownLeft, MessageCircle } from "lucide-react";

const channels = [
  { name: "اینستاگرام", label: "INSTAGRAM", href: "https://www.instagram.com/plixo.ir/", tone: "instagram", handle: "@plixo.ir" },
  { name: "تلگرام", label: "TELEGRAM", href: "https://t.me/plixo_ir", tone: "telegram", handle: "@plixo_ir" },
];

function ChannelLogo({ tone }: { tone: string }) {
  if (tone === "telegram") return <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="currentColor" opacity=".16"/><path d="M36.8 13.2 31.7 36c-.4 1.6-1.4 2-2.8 1.2l-7.7-5.7-3.7 3.6c-.4.4-.8.8-1.6.8l.6-7.9 14.4-13c.6-.6-.1-.9-.9-.4L12.2 26.1l-7.6-2.4c-1.7-.5-1.7-1.7.4-2.5l29.6-11.4c1.4-.5 2.6.3 2.2 3.4Z" fill="currentColor"/></svg>;
  return <svg viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="ig-gradient" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#feda75"/><stop offset=".5" stopColor="#d62976"/><stop offset="1" stopColor="#4f5bd5"/></linearGradient></defs><rect x="5" y="5" width="38" height="38" rx="12" fill="none" stroke="url(#ig-gradient)" strokeWidth="3.5"/><circle cx="24" cy="24" r="8.5" fill="none" stroke="currentColor" strokeWidth="3"/><circle cx="35" cy="13" r="2.3" fill="currentColor"/></svg>;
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
            <span className="hm-social-primary-copy"><b>گفت‌وگو در {channel.name}</b><small dir="ltr">{channel.handle}</small></span>
            <MessageCircle className="hm-social-primary-arrow" size={20} />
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
