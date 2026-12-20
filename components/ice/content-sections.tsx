"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpLeft, MoveUpRight, Check, Package, Video, Aperture, Bot, Globe, Workflow, Palette, Clapperboard, Megaphone, ShoppingBag, MessageCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const request = (_service: string) => "https://t.me/plixo_ir";
const aiServices = [
  { icon: Package, title: "تصاویر محصول با هوش مصنوعی", desc: "تصاویر حرفه‌ای محصول با کیفیت استودیویی، بدون نیاز به عکاسی سنتی.", price: "استعلام قیمت", tag: "AI VISUALS", tone: "violet" },
  { icon: Video, title: "ویدیو تبلیغاتی و آواتار AI", desc: "ویدیوهای تبلیغاتی و پرزنتورهای هوشمند برای معرفی خدمات و محصولات.", price: "استعلام قیمت", tag: "VIDEO / AVATARS", tone: "pink" },
  { icon: Aperture, title: "تبلیغات CGI و سه‌بعدی", desc: "انیمیشن و تصاویر سه‌بعدی محصول برای کمپین‌هایی که متوقف‌تان می‌کنند.", price: "استعلام قیمت", tag: "CGI / 3D", tone: "cyan" },
  { icon: Bot, title: "چت‌بات و ایجنت هوشمند", desc: "پاسخ‌گویی به مشتریان، دریافت سرنخ و رزرو خودکار در تمام ساعات.", price: "استعلام قیمت", tag: "AI AGENTS", tone: "lime" },
  { icon: Globe, title: "اپلیکیشن و وب‌سایت هوشمند", desc: "ابزارهای اختصاصی، وب‌اپلیکیشن و وب‌سایت متناسب با فرایند کسب‌وکار.", price: "استعلام قیمت", tag: "WEB APPS", tone: "violet" },
  { icon: Workflow, title: "اتوماسیون هوشمند", desc: "اتصال ابزارها و خودکارسازی سرنخ‌ها، رزروها و جریان‌های کاری.", price: "استعلام قیمت", tag: "AUTOMATION", tone: "cyan" },
];
const categories = [
  { icon: Palette, title: "طراحی", items: ["طراحی پست و استوری شبکه‌های اجتماعی", "لوگو و هویت بصری برند", "پرزنتیشن و پروفایل شرکتی", "طراحی چاپ و بسته‌بندی", "طراحی غرفه و نمایشگاه"] },
  { icon: Clapperboard, title: "ویدیو و موشن", items: ["ریلز و ویدیوهای کوتاه", "ویدیو معرفی و تبلیغاتی", "موشن لوگو و موشن گرافیک", "سناریو و ایده‌پردازی تبلیغاتی", "تولید ویدیو و عکاسی"] },
  { icon: Megaphone, title: "مارکتینگ و رشد", items: ["مدیریت ماهانه شبکه‌های اجتماعی", "تبلیغات و کمپین‌های دیجیتال", "سئو محلی و پروفایل کسب‌وکار", "کپی‌رایتینگ و تولید محتوا", "تحلیل و استراتژی شبکه‌های اجتماعی"] },
  { icon: ShoppingBag, title: "وب و تجارت الکترونیک", items: ["طراحی وب‌سایت و لندینگ‌پیج", "راه‌اندازی فروشگاه آنلاین", "طراحی UI/UX", "بهینه‌سازی تجربه خرید"] },
];
const steps = [
  ["01", "نیاز خود را مطرح کنید", "یک پیام کوتاه کافی است تا نیاز و هدف پروژه را بهتر بشناسیم.", "/images/process/01-brief.jpg"],
  ["02", "با AI و تخصص انسانی می‌سازیم", "درباره محدوده، هزینه و زمان توافق می‌کنیم؛ سپس اجرا را شروع می‌کنیم.", "/images/process/02-creation.jpg"],
  ["03", "راه‌اندازی و تحویل", "فایل نهایی یا راهکار آماده‌ی استفاده را تحویل خواهید گرفت.", "/images/process/03-delivery.jpg"],
];
const faqs = [
  ["می‌توانید اپلیکیشن یا چت‌بات اختصاصی بسازید؟", "بله. مسئله‌ی کسب‌وکارت را توضیح بده تا راهکار، زمان‌بندی و برآورد هزینه را پیشنهاد کنیم."],
  ["قیمت‌ها ثابت هستند؟", "قیمت هر پروژه به محدوده و خروجی موردنیاز بستگی دارد. پیش از شروع، پیشنهاد قیمت شفاف ارائه می‌کنیم."],
  ["در فرایند خلاقیت از هوش مصنوعی استفاده می‌کنید؟", "بله، هرجا ارزش واقعی ایجاد کند. خروجی نهایی با کنترل کیفی و حفظ هویت برند آماده می‌شود."],
  ["تحویل پروژه چقدر زمان می‌برد؟", "زمان تحویل به نوع و حجم پروژه بستگی دارد و پس از بررسی brief مشخص می‌شود."],
  ["برای شروع چه اطلاعاتی لازم است؟", "هدف، مخاطب، راهنمای برند یا لوگو، محتوای موجود و زمان موردنظر کمک می‌کند دقیق‌تر شروع کنیم."],
  ["چند مرحله بازبینی در نظر گرفته می‌شود؟", "تعداد خروجی‌ها، بازبینی‌ها و زمان‌بندی پیش از شروع در محدوده پروژه مشخص می‌شوند."],
  ["می‌توانم پروژه تک‌مرحله‌ای سفارش بدهم؟", "بله؛ هم پروژه‌های مستقل و یک‌باره و هم همکاری‌های دوره‌ای قابل انجام‌اند."],
  ["با مشتریان خارج از ایران هم کار می‌کنید؟", "بله، امکان همکاری آنلاین با برندها و تیم‌ها در کشورهای مختلف وجود دارد."],
];
const fade = { initial: { opacity: 0, y: 22 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: .12 }, transition: { duration: .55 } };

const portfolioCatalog = [
  { key: "service-01", title: "طراحی سایت", type: "DESIGN / WEB" },
  { key: "service-02", title: "طراحی سایت فروشگاهی", type: "E-COMMERCE" },
  { key: "service-03", title: "طراحی UI و UX", type: "UI / UX" },
  { key: "service-04", title: "لوگو و هویت بصری", type: "BRAND IDENTITY" },
  { key: "service-05", title: "طراحی پست و استوری", type: "SOCIAL DESIGN" },
  { key: "service-06", title: "چاپ و بسته‌بندی", type: "PRINT / PACKAGING" },
  { key: "service-07", title: "پرزنتیشن شرکتی", type: "PRESENTATION" },
  { key: "service-08", title: "برنامه‌نویسی اختصاصی", type: "CUSTOM DEVELOPMENT" },
  { key: "service-09", title: "توسعه وردپرس", type: "WORDPRESS" },
  { key: "service-10", title: "اپلیکیشن موبایل", type: "MOBILE APP" },
  { key: "service-11", title: "فروشگاه آنلاین", type: "ONLINE STORE" },
  { key: "service-12", title: "ربات تلگرام و مینی‌اپ", type: "TELEGRAM / MINI APP" },
  { key: "service-13", title: "CRM اختصاصی", type: "CUSTOM CRM" },
  { key: "service-14", title: "n8n و Workflow", type: "WORKFLOW AUTOMATION" },
  { key: "service-15", title: "ویدیو تبلیغاتی", type: "ADVERTISING VIDEO" },
  { key: "service-16", title: "ریلز و ویدیو کوتاه", type: "SHORT-FORM VIDEO" },
  { key: "service-17", title: "موشن گرافیک و CGI", type: "MOTION / CGI" },
  { key: "service-18", title: "عکاسی و تولید محتوا", type: "PHOTO / CONTENT" },
  { key: "service-19", title: "مدیریت شبکه‌های اجتماعی", type: "SOCIAL MEDIA" },
  { key: "service-20", title: "تبلیغات و کمپین دیجیتال", type: "DIGITAL CAMPAIGNS" },
  { key: "service-21", title: "سئو و استراتژی محتوا", type: "SEO / CONTENT STRATEGY" },
  { key: "service-22", title: "کپی‌رایتینگ", type: "COPYWRITING" },
  { key: "service-23", title: "تصاویر محصول با AI", type: "AI PRODUCT VISUALS" },
  { key: "service-24", title: "ویدیو و آواتار هوشمند", type: "AI VIDEO / AVATAR" },
  { key: "service-25", title: "چت‌بات و ایجنت هوشمند", type: "AI CHATBOTS" },
  { key: "service-26", title: "اتوماسیون هوشمند", type: "AI AUTOMATION" },
  { key: "service-27", title: "ابزارهای اختصاصی AI", type: "CUSTOM AI TOOLS" },
  { key: "service-28", title: "مشاوره و پیاده‌سازی AI", type: "AI CONSULTING" },
];

export function Portfolio() {
  const [items, setItems] = useState<{ key: string; image: string; title: string; type: string }[]>([]);

  useEffect(() => {
    fetch("/api/homepage-images")
      .then((response) => response.ok ? response.json() : [])
      .then((rows) => {
        if (!Array.isArray(rows)) return;
        const imageByKey = new Map<string, string>(
          rows
            .filter((row) => row.section === "portfolio" && row.key && row.image_url)
            .map((row) => [row.key, row.image_url]),
        );
        const databaseItems = portfolioCatalog.flatMap((project) => {
          const image = imageByKey.get(project.key);
          return image ? [{ ...project, image }] : [];
        });
        setItems(databaseItems);
      })
      .catch(() => undefined);
  }, []);

  return <section className="hm-section hm-portfolio" id="portfolio"><div className="container"><div className="hm-section-heading"><div><span className="eyebrow"><span className="eyebrow-mark" /> SELECTED WORK</span><h2>پروژه‌های <span className="gradient-type">منتخب</span></h2></div><a href="/#contact" className="text-link">همکاری روی پروژه بعدی <ArrowUpLeft size={15} /></a></div><div className="hm-portfolio-grid">{items.length ? items.map((item) => <a href="/#contact" className="hm-portfolio-item" key={item.key}><Image src={item.image} alt={item.title} fill sizes="(max-width: 680px) 50vw, (max-width: 1024px) 33vw, 25vw" quality={75} loading="lazy" /><div className="hm-portfolio-overlay"><small>{item.type}</small><b>{item.title}</b><i><ArrowUpLeft size={17} /></i></div></a>) : <p className="hm-portfolio-note">نمونه‌کارها پس از ثبت تصاویر در فضای Plixo نمایش داده می‌شوند.</p>}</div></div></section>;
}

export function AIServiceCards() {
  return <section className="hm-section hm-ai-services" id="ai-services"><div className="container"><div className="hm-section-heading hm-services-heading"><div><span className="eyebrow"><span className="eyebrow-mark" /> SERVICES</span><h2>با هوش مصنوعی <span className="gradient-type">چه می‌سازیم؟</span></h2><p>خدمت موردنظر را انتخاب کنید یا نیاز خود را با ما در میان بگذارید.</p></div><span className="hm-price-note">قیمت‌ها پس از بررسی نیاز پروژه اعلام می‌شوند.</span></div><div className="hm-ai-grid">{aiServices.map((service, i) => <motion.article className={"hm-ai-card tone-" + service.tone} key={service.title} {...fade} transition={{ duration: .45, delay: i * .06 }}><div className="hm-ai-card-top"><span><service.icon size={22} /></span><small>{service.tag}</small></div><h3>{service.title}</h3><p>{service.desc}</p><a href={request(service.title)} className="hm-learn-link">درخواست و مشاوره <MoveUpRight size={14} /></a><div className="hm-price-row"><span>{service.price}</span><a href={request(service.title)}>درخواست <ArrowUpLeft size={15} /></a></div></motion.article>)}</div></div></section>;
}

export function CreativeServices() {
  return <section className="hm-section hm-creative-services" id="creative-services"><div className="container"><div className="hm-section-heading"><div><span className="eyebrow"><span className="eyebrow-mark" /> CREATIVE & MARKETING</span><h2>خدمات خلاقانه و تخصصی <span className="gradient-type">برای رشد برند</span></h2><p>خدمات شفاف، قابل سفارش و متناسب با نیاز برند.</p></div></div><div className="hm-category-pricing">{categories.map((category, i) => <article className="hm-price-category" key={category.title}><div className="hm-price-category-head"><span><category.icon size={20} /></span><h3>{category.title}</h3><small>0{i + 1}</small></div><ul>{category.items.map(item => <li key={item}><span>{item}</span><a href={request(item)}>استعلام قیمت <ArrowUpLeft size={13} /></a></li>)}</ul><a className="hm-category-detail" href={request(category.title)}>مشاهده جزئیات <MoveUpRight size={14} /></a></article>)}</div><div className="hm-budget-callout"><div><b>برای انتخاب خدمت مناسب به راهنمایی نیاز دارید؟</b><p>اهداف و بودجه خود را مطرح کنید تا مسیر مناسب را پیشنهاد دهیم.</p></div><a className="button button-primary" href={request("پیشنهاد خدمات و بودجه")}>دریافت پیشنهاد <ArrowUpLeft size={16} /></a></div></div></section>;
}

export function Process() {
  return <section className="hm-section hm-process" id="process"><div className="container"><div className="hm-section-heading"><div><span className="eyebrow"><span className="eyebrow-mark" /> HOW IT WORKS</span><h2>سه مرحله <span className="gradient-type">همکاری</span></h2></div></div><div className="hm-steps">{steps.map(([number, title, desc, image]) => <article className="hm-step hm-step-image" key={number}><Image className="hm-step-image-bg" src={image} alt="" fill sizes="(max-width: 680px) 100vw, 33vw" loading="lazy" quality={72} /><span className="hm-step-number">{number}</span><div className="hm-step-copy"><h3>{title}</h3><p>{desc}</p></div><i><Check size={16} /></i></article>)}</div></div></section>;
}

export function FAQ() {
  return (
    <section className="hm-section hm-faq" id="faq">
      <div className="container hm-faq-layout">
        <div className="hm-faq-intro">
          <span className="eyebrow"><span className="eyebrow-mark" /> FAQ / راهنمای همکاری</span>
          <h2>پاسخ پرسش‌های <span className="gradient-type">شما</span></h2>
          <p>اطلاعات موردنیاز برای آشنایی با خدمات و روند همکاری با Plixo را اینجا پیدا کنید.</p>
          <a href={request("پرسش درباره خدمات")} className="button button-outline">سؤال دیگری دارید؟ <MessageCircle size={15} /></a>
          <div className="hm-faq-note"><span className="hm-faq-note-icon"><MessageCircle size={17}/></span><span><b>در ارتباط هستیم</b><small>برای دریافت راهنمایی بیشتر، پیام دهید.</small></span></div>
        </div>
        <div className="hm-faq-content">
          <div className="hm-faq-content-heading"><span>پرسش‌های پرتکرار</span><small>{faqs.length.toString().padStart(2,"0")} پاسخ</small></div>
          <Accordion type="single" collapsible className="hm-faq-list">
            {faqs.map(([q, a], i) => (
              <AccordionItem value={"faq-" + i} key={q} className="hm-faq-item">
                <AccordionTrigger><span className="hm-faq-number">{String(i + 1).padStart(2,"0")}</span><span className="hm-faq-question">{q}</span></AccordionTrigger>
                <AccordionContent><div className="hm-faq-answer">{a}</div></AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

export function ProductPromo() {
  return <section className="hm-product-promo"><div className="container"><div className="hm-product-card"><div className="hm-product-orbit" /><div className="hm-product-copy"><span className="eyebrow"><span className="eyebrow-mark" /> BEYOND CREATIVE</span><h2>یک گام فراتر؛<br /><span className="gradient-type">سیستم‌های هوشمند</span> برای کسب‌وکارها</h2><p>از چت‌بات و ایجنت‌های پاسخ‌گو تا اتوماسیون فرایندها و ابزارهای اختصاصی؛ راهکارهایی که کارهای روزمره را ساده‌تر می‌کنند.</p><a href="/#contact" className="button button-primary">مشاوره راهکار هوشمند <ArrowUpLeft size={16} /></a></div><div className="hm-product-visual"><div className="hm-dashboard"><div className="hm-dashboard-top"><i /><i /><i /><span>PLIXO / SMART SYSTEMS</span></div><div className="hm-dashboard-content"><div className="hm-dashboard-stat"><small>LEADS CAPTURED</small><b>+128%</b><span>↗ this month</span></div><div className="hm-dashboard-bars"><i /><i /><i /><i /><i /><i /><i /></div><div className="hm-dashboard-row"><span /><b>AI ASSISTANT</b><em>ACTIVE</em></div><div className="hm-dashboard-row"><span /><b>WORKFLOW</b><em>READY</em></div></div></div></div></div></div></section>;
}

function PlatformMark({ tone }: { tone: string }) {
  const glyph = tone === "bale" ? "ب" : tone === "soroush" ? "س" : "ا";
  return <svg viewBox="0 0 48 48" role="img" aria-label={tone === "bale" ? "نشان بله" : tone === "soroush" ? "نشان سروش" : "نشان ایتا"}><rect x="3" y="3" width="42" height="42" rx="14" fill="currentColor" opacity=".13" /><path d="M12 15.5c0-2 1.6-3.5 3.5-3.5h17c2 0 3.5 1.5 3.5 3.5v13c0 2-1.5 3.5-3.5 3.5H23l-7 5v-5h-.5c-1.9 0-3.5-1.5-3.5-3.5Z" fill="none" stroke="currentColor" strokeWidth="2" opacity=".8" /><text x="24" y="29" textAnchor="middle" fontSize="17" fontWeight="800" fill="currentColor">{glyph}</text></svg>;
}

export function SocialPresence() {
  const platforms = [
    { name: "بله", label: "BALE", href: "https://ble.ir/plixo_ir", tone: "bale" },
    { name: "سروش", label: "Soroush", href: "https://splus.ir/plixo_ir", tone: "soroush" },
    { name: "ایتا", label: "EITAA", href: "https://eitaa.com/plixo_ir", tone: "eitaa" },
  ];
  return <section className="hm-social-presence" aria-labelledby="hm-social-title"><div className="container">
    <div className="hm-social-presence-heading"><span className="eyebrow"><span className="eyebrow-mark" /> FIND US ELSEWHERE</span><h2 id="hm-social-title">در این پیام‌رسان‌ها هم <span className="gradient-type">پاسخ‌گوی شما هستیم</span></h2><p>برای ارتباط و پیگیری، حساب رسمی Plixo را در این پیام‌رسان‌ها دنبال کنید.</p></div>
    <div className="hm-social-presence-grid">{platforms.map((platform) => <a className={"hm-social-presence-card " + platform.tone} href={platform.href} target="_blank" rel="noreferrer" key={platform.tone}><span className="hm-social-presence-mark"><PlatformMark tone={platform.tone} /></span><span><small>{platform.label}</small><b>{platform.name}</b><em>@plixo_ir</em></span><ArrowUpLeft size={18}/></a>)}</div>
  </div></section>;
}

export function Contact() {
  return <section className="hm-final-cta" id="contact"><div className="container"><div className="hm-final-inner"><span className="eyebrow"><span className="eyebrow-mark" /> LET'S BUILD SOMETHING</span><h2>ترجیح می‌دهید از کجا شروع کنیم؟<br /><span className="gradient-type">گفت‌وگو را آغاز کنیم</span></h2><p>برای دریافت راهکار و برآورد اولیه، کافی است پیام دهید.</p><a href="https://t.me/plixo_ir" target="_blank" rel="noreferrer" className="button button-primary">گفت‌وگو با Plixo <ArrowUpLeft size={17} /></a><small>پاسخ‌گویی از طریق راه ارتباطی ثبت‌شده</small></div></div></section>;
}

export function Footer() {
  return <footer className="hm-footer"><div className="container"><div className="hm-footer-main"><div><a href="/#home" className="brand-lockup" aria-label="Plixo Creative Studio"><img className="brand-logo" src="/api/homepage-images/file/brand/plixo-logo.png" alt="" width={42} height={42} /><span>PLIXO<small>CREATIVE STUDIO</small></span></a><p>پیوند خلاقیت، فناوری و راهکارهای اثرگذار.</p></div><div><b>دسترسی سریع</b><a href="/#services">خدمات</a><a href="/#portfolio">نمونه‌کارها</a><a href="/#process">فرآیند همکاری</a><a href="/#faq">سؤالات متداول</a></div><div><b>ارتباط با ما</b><a href="https://t.me/plixo_ir" target="_blank" rel="noreferrer">تلگرام Plixo</a><a href="https://eitaa.com/plixo_ir" target="_blank" rel="noreferrer">ایتا Plixo</a><a href="https://plixo.ir" target="_blank" rel="noreferrer">Plixo.ir</a></div></div><div className="hm-footer-bottom"><span>© 2026 Plixo Studio. All rights reserved.</span><span className="hm-footer-affiliation">وابسته به شرکت جریان پویای تخیل</span><a href="https://plixo.ir" target="_blank" rel="noreferrer">Plixo.ir</a><a href="/#home">بازگشت به بالا ↑</a></div></div></footer>;
}
