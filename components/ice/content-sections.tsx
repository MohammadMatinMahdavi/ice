"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Check, Package, Video, Aperture, Bot, Globe, Workflow, Palette, Clapperboard, Megaphone, ShoppingBag, MessageCircle, Eye } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const request = (_service: string) => "https://t.me/plixo_ir";
const aiServices = [
  { icon: Package, title: "تصاویر محصول با هوش مصنوعی", desc: "تصاویر حرفه‌ای محصول با کیفیت استودیویی، بدون نیاز به عکاسی سنتی.", price: "استعلام قیمت", tag: "تصاویر محصول", tone: "violet" },
  { icon: Video, title: "ویدیو تبلیغاتی و آواتار AI", desc: "ویدیوهای تبلیغاتی و پرزنتورهای هوشمند برای معرفی خدمات و محصولات.", price: "استعلام قیمت", tag: "ویدیو و آواتار", tone: "pink" },
  { icon: Aperture, title: "تبلیغات CGI و سه‌بعدی", desc: "انیمیشن و تصاویر سه‌بعدی محصول برای کمپین‌هایی که متوقف‌تان می‌کنند.", price: "استعلام قیمت", tag: "تبلیغات سه‌بعدی", tone: "cyan" },
  { icon: Bot, title: "چت‌بات و ایجنت هوشمند", desc: "پاسخ‌گویی به مشتریان، دریافت سرنخ و رزرو خودکار در تمام ساعات.", price: "استعلام قیمت", tag: "دستیارهای هوشمند", tone: "lime" },
  { icon: Globe, title: "اپلیکیشن و وب‌سایت هوشمند", desc: "ابزارهای اختصاصی، وب‌اپلیکیشن و وب‌سایت متناسب با فرایند کسب‌وکار.", price: "استعلام قیمت", tag: "وب‌سایت و اپلیکیشن", tone: "violet" },
  { icon: Workflow, title: "اتوماسیون هوشمند", desc: "اتصال ابزارها و خودکارسازی سرنخ‌ها، رزروها و جریان‌های کاری.", price: "استعلام قیمت", tag: "خودکارسازی", tone: "cyan" },
];
const categories = [
  { icon: Palette, title: "طراحی", items: ["طراحی پست و استوری شبکه‌های اجتماعی", "لوگو و هویت بصری برند", "پرزنتیشن و پروفایل شرکتی", "طراحی چاپ و بسته‌بندی", "طراحی غرفه و نمایشگاه"] },
  { icon: Clapperboard, title: "ویدیو و موشن", items: ["ریلز و ویدیوهای کوتاه", "ویدیو معرفی و تبلیغاتی", "موشن لوگو و موشن گرافیک", "سناریو و ایده‌پردازی تبلیغاتی", "تولید ویدیو و عکاسی"] },
  { icon: Megaphone, title: "مارکتینگ و رشد", items: ["مدیریت ماهانه شبکه‌های اجتماعی", "تبلیغات و کمپین‌های دیجیتال", "سئو محلی و پروفایل کسب‌وکار", "کپی‌رایتینگ و تولید محتوا", "تحلیل و استراتژی شبکه‌های اجتماعی"] },
  { icon: ShoppingBag, title: "وب و تجارت الکترونیک", items: ["طراحی وب‌سایت و لندینگ‌پیج", "راه‌اندازی فروشگاه آنلاین", "طراحی UI/UX", "بهینه‌سازی تجربه خرید"] },
];
const steps = [
  { key: "process-01", number: "01", title: "نیاز خود را مطرح کنید", desc: "یک پیام کوتاه کافی است تا نیاز و هدف پروژه را بهتر بشناسیم." },
  { key: "process-02", number: "02", title: "با AI و تخصص انسانی می‌سازیم", desc: "درباره محدوده، هزینه و زمان توافق می‌کنیم؛ سپس اجرا را شروع می‌کنیم." },
  { key: "process-03", number: "03", title: "راه‌اندازی و تحویل", desc: "فایل نهایی یا راهکار آماده‌ی استفاده را تحویل خواهید گرفت." },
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
  { key: "service-01", title: "طراحی سایت", type: "طراحی وب" },
  { key: "service-02", title: "طراحی سایت فروشگاهی", type: "فروشگاه اینترنتی" },
  { key: "service-03", title: "طراحی UI و UX", type: "رابط و تجربه کاربری" },
  { key: "service-04", title: "لوگو و هویت بصری", type: "هویت بصری" },
  { key: "service-05", title: "طراحی پست و استوری", type: "طراحی شبکه‌های اجتماعی" },
  { key: "service-06", title: "چاپ و بسته‌بندی", type: "چاپ و بسته‌بندی" },
  { key: "service-07", title: "پرزنتیشن شرکتی", type: "ارائه شرکتی" },
  { key: "service-08", title: "برنامه‌نویسی اختصاصی", type: "توسعه اختصاصی" },
  { key: "service-09", title: "توسعه وردپرس", type: "وردپرس" },
  { key: "service-10", title: "اپلیکیشن موبایل", type: "اپلیکیشن موبایل" },
  { key: "service-11", title: "فروشگاه آنلاین", type: "فروشگاه آنلاین" },
  { key: "service-12", title: "ربات تلگرام و مینی‌اپ", type: "ربات و مینی‌اپ" },
  { key: "service-13", title: "CRM اختصاصی", type: "مدیریت ارتباط با مشتری" },
  { key: "service-14", title: "n8n و Workflow", type: "اتوماسیون فرایند" },
  { key: "service-15", title: "ویدیو تبلیغاتی", type: "ویدیو تبلیغاتی" },
  { key: "service-16", title: "ریلز و ویدیو کوتاه", type: "ویدیو کوتاه" },
  { key: "service-17", title: "موشن گرافیک و CGI", type: "موشن و تصاویر سه‌بعدی" },
  { key: "service-18", title: "عکاسی و تولید محتوا", type: "عکاسی و محتوا" },
  { key: "service-19", title: "مدیریت شبکه‌های اجتماعی", type: "شبکه‌های اجتماعی" },
  { key: "service-20", title: "تبلیغات و کمپین دیجیتال", type: "کمپین دیجیتال" },
  { key: "service-21", title: "سئو و استراتژی محتوا", type: "سئو و استراتژی محتوا" },
  { key: "service-22", title: "کپی‌رایتینگ", type: "متن تبلیغاتی" },
  { key: "service-23", title: "تصاویر محصول با AI", type: "تصاویر محصول هوشمند" },
  { key: "service-24", title: "ویدیو و آواتار هوشمند", type: "ویدیو و آواتار هوشمند" },
  { key: "service-25", title: "چت‌بات و ایجنت هوشمند", type: "چت‌بات هوشمند" },
  { key: "service-26", title: "اتوماسیون هوشمند", type: "اتوماسیون هوشمند" },
  { key: "service-27", title: "ابزارهای اختصاصی AI", type: "ابزارهای هوشمند اختصاصی" },
  { key: "service-28", title: "مشاوره و پیاده‌سازی AI", type: "مشاوره هوش مصنوعی" },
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

  return <section className="hm-section hm-portfolio" id="portfolio"><div className="container"><div className="hm-section-heading"><div><span className="eyebrow"><span className="eyebrow-mark" /> نمونه‌کارهای منتخب</span><h2>پروژه‌های <span className="gradient-type">منتخب</span></h2></div><a href="/#contact" className="text-link">همکاری روی پروژه بعدی </a></div><div className="hm-portfolio-grid">{items.length ? items.map((item) => <a href="/#contact" className="hm-portfolio-item" key={item.key}><Image src={item.image} alt={item.title} fill sizes="(max-width: 680px) 50vw, (max-width: 1024px) 33vw, 25vw" quality={75} loading="lazy" /><div className="hm-portfolio-overlay"><small>{item.type}</small><b>{item.title}</b><i><Eye size={17} /></i></div></a>) : <p className="hm-portfolio-note">نمونه‌کارها پس از ثبت تصاویر در فضای Plixo نمایش داده می‌شوند.</p>}</div></div></section>;
}

export function AiServiceCards() {
  return <section className="hm-section hm-ai-services" id="ai-services"><div className="container"><div className="hm-section-heading hm-services-heading"><div><span className="eyebrow"><span className="eyebrow-mark" /> خدمات تخصصی</span><h2>با هوش مصنوعی <span className="gradient-type">چه می‌سازیم؟</span></h2><p>خدمت موردنظر را انتخاب کنید یا نیاز خود را با ما در میان بگذارید.</p></div><span className="hm-price-note">قیمت‌ها پس از بررسی نیاز پروژه اعلام می‌شوند.</span></div><div className="hm-ai-grid">{aiServices.map((service, i) => <motion.article className={"hm-ai-card tone-" + service.tone} key={service.title} {...fade} transition={{ duration: .45, delay: i * .06 }}><div className="hm-ai-card-top"><span><service.icon size={22} /></span><small>{service.tag}</small></div><h3>{service.title}</h3><p>{service.desc}</p><a href={request(service.title)} className="hm-learn-link">درخواست و مشاوره </a><div className="hm-price-row"><span>{service.price}</span><a href={request(service.title)}>درخواست </a></div></motion.article>)}</div></div></section>;
}

export function CreativeServices() {
  return <section className="hm-section hm-creative-services" id="creative-services"><div className="container"><div className="hm-section-heading"><div><span className="eyebrow"><span className="eyebrow-mark" /> خلاقیت و بازاریابی</span><h2>خدمات خلاقانه و تخصصی <span className="gradient-type">برای رشد برند</span></h2><p>خدمات شفاف، قابل سفارش و متناسب با نیاز برند.</p></div></div><div className="hm-category-pricing">{categories.map((category, i) => <article className="hm-price-category" key={category.title}><div className="hm-price-category-head"><span><category.icon size={20} /></span><h3>{category.title}</h3><small>0{i + 1}</small></div><ul>{category.items.map(item => <li key={item}><span>{item}</span><a href={request(item)}>استعلام قیمت </a></li>)}</ul><a className="hm-category-detail" href={request(category.title)}>مشاهده جزئیات </a></article>)}</div><div className="hm-budget-callout"><div><b>برای انتخاب خدمت مناسب به راهنمایی نیاز دارید؟</b><p>اهداف و بودجه خود را مطرح کنید تا مسیر مناسب را پیشنهاد دهیم.</p></div><a className="button button-primary" href={request("پیشنهاد خدمات و بودجه")}>دریافت پیشنهاد </a></div></div></section>;
}

export function Process() {
  const [images, setImages] = useState<Record<string, string>>({});
  useEffect(() => {
    let active = true;
    fetch("/api/homepage-images")
      .then((response) => response.ok ? response.json() : [])
      .then((rows) => {
        if (!active || !Array.isArray(rows)) return;
        const next: Record<string, string> = {};
        for (const row of rows) {
          if (row.section === "process" && typeof row.key === "string" && typeof row.image_url === "string") next[row.key] = row.image_url;
        }
        setImages(next);
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);
  return <section className="hm-section hm-process" id="process"><div className="container"><div className="hm-section-heading"><div><span className="eyebrow"><span className="eyebrow-mark" /> مراحل همکاری</span><h2>سه مرحله <span className="gradient-type">همکاری</span></h2></div></div><div className="hm-steps">{steps.map((step) => <article className="hm-step hm-step-image" key={step.key}>{images[step.key] ? <Image className="hm-step-image-bg" src={images[step.key]} alt={step.title} fill sizes="(max-width: 680px) 100vw, 33vw" loading="lazy" quality={72} /> : <div className="hm-step-image-fallback" aria-hidden="true" />}<span className="hm-step-number">{step.number}</span><div className="hm-step-copy"><h3>{step.title}</h3><p>{step.desc}</p></div><i><Check size={16} /></i></article>)}</div></div></section>;
}

export function FAQ() {
  return (
    <section className="hm-section hm-faq" id="faq">
      <div className="container hm-faq-layout">
        <div className="hm-faq-intro">
          <span className="eyebrow"><span className="eyebrow-mark" /> راهنمای همکاری راهنمای همکاری</span>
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
                <AccordionTrigger><span className="hm-faq-number"><MessageCircle size={15} /></span><span className="hm-faq-question">{q}</span></AccordionTrigger>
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
  return <section className="hm-product-promo"><div className="container"><div className="hm-product-card"><div className="hm-product-orbit" /><div className="hm-product-copy"><span className="eyebrow"><span className="eyebrow-mark" /> فراتر از خلاقیت</span><h2>یک گام فراتر؛<br /><span className="gradient-type">سیستم‌های هوشمند</span> برای کسب‌وکارها</h2><p>از چت‌بات و ایجنت‌های پاسخ‌گو تا اتوماسیون فرایندها و ابزارهای اختصاصی؛ راهکارهایی که کارهای روزمره را ساده‌تر می‌کنند.</p><a href="/#contact" className="button button-primary">مشاوره راهکار هوشمند </a></div><div className="hm-product-visual"><div className="hm-dashboard"><div className="hm-dashboard-top"><i /><i /><i /><span>سامانه‌های هوشمند پلکسیو</span></div><div className="hm-dashboard-content"><div className="hm-dashboard-stat"><small>مشتریان بالقوه</small><b>+128%</b><span>↗ this month</span></div><div className="hm-dashboard-bars"><i /><i /><i /><i /><i /><i /><i /></div><div className="hm-dashboard-row"><span /><b>دستیار هوشمند</b><em>فعال</em></div><div className="hm-dashboard-row"><span /><b>فرایند کاری</b><em>آماده</em></div></div></div></div></div></div></section>;
}

export function SocialPresence() {
  const [brandAssets, setBrandAssets] = useState<Record<string, { image_url: string; href?: string; handle?: string }>>({});
  useEffect(() => {
    fetch("/api/brand-assets").then((response) => response.ok ? response.json() : []).then((rows) => {
      if (!Array.isArray(rows)) return;
      setBrandAssets(Object.fromEntries(rows.filter((row) => row.image_url).map((row) => [row.key, { image_url: row.image_url, href: row.href, handle: row.handle }])));
    }).catch(() => undefined);
  }, []);
  const platforms = [
    { key: "bale", name: "بله", href: "https://ble.ir/plixo_ir", tone: "bale" },
    { key: "soroush", name: "سروش", href: "https://splus.ir/plixo_ir", tone: "soroush" },
    { key: "eitaa", name: "ایتا", href: "https://eitaa.com/plixo_ir", tone: "eitaa" },
  ];
  return <section className="hm-social-presence" aria-labelledby="hm-social-title"><div className="container">
    <div className="hm-social-presence-heading"><span className="eyebrow"><span className="eyebrow-mark" /> راه‌های ارتباطی دیگر</span><h2 id="hm-social-title">در این پیام‌رسان‌ها هم <span className="gradient-type">پاسخ‌گوی شما هستیم</span></h2><p>برای ارتباط و پیگیری، حساب رسمی Plixo را در این پیام‌رسان‌ها دنبال کنید.</p></div>
    <div className="hm-social-presence-grid">{platforms.map((platform) => <a className={"hm-social-presence-card " + platform.tone} href={brandAssets[platform.key]?.href || platform.href} target="_blank" rel="noreferrer" key={platform.tone}><span className="hm-social-presence-mark">{brandAssets[platform.key]?.image_url ? <img src={brandAssets[platform.key].image_url} alt="" /> : <span aria-hidden="true">{platform.name.slice(0,1)}</span>}</span><span><b>{platform.name}</b><em>{brandAssets[platform.key]?.handle || "@plixo_ir"}</em></span></a>)}</div>
  </div></section>;
}

export function Contact() {
  return <section className="hm-final-cta" id="contact"><div className="container"><div className="hm-final-inner"><span className="eyebrow"><span className="eyebrow-mark" /> شروع یک همکاری تازه</span><h2>ترجیح می‌دهید از کجا شروع کنیم؟<br /><span className="gradient-type">گفت‌وگو را آغاز کنیم</span></h2><p>برای دریافت راهکار و برآورد اولیه، کافی است پیام دهید.</p><a href="https://t.me/plixo_ir" target="_blank" rel="noreferrer" className="button button-primary">گفت‌وگو با Plixo </a><small>پاسخ‌گویی از طریق راه ارتباطی ثبت‌شده</small></div></div></section>;
}

export function Footer() {
  return <footer className="hm-footer"><div className="container"><div className="hm-footer-main"><div><a href="/#home" className="brand-lockup" aria-label="Plixo Creative Studio"><img className="brand-logo" src="/api/homepage-images/file/brand/plixo-logo.png" alt="" width={42} height={42} /><span>PLIXO<small>CREATIVE STUDIO</small></span></a><p>پیوند خلاقیت، فناوری و راهکارهای اثرگذار.</p></div><div><b>دسترسی سریع</b><a href="/#services">خدمات</a><a href="/#portfolio">نمونه‌کارها</a><a href="/#process">فرآیند همکاری</a><a href="/#faq">سؤالات متداول</a></div><div><b>ارتباط با ما</b><a href="https://t.me/plixo_ir" target="_blank" rel="noreferrer">تلگرام Plixo</a><a href="https://eitaa.com/plixo_ir" target="_blank" rel="noreferrer">ایتا Plixo</a><a href="https://plixo.ir" target="_blank" rel="noreferrer">Plixo.ir</a></div></div><div className="hm-footer-bottom"><span>© 2026 Plixo Studio. All rights reserved.</span><span className="hm-footer-affiliation">وابسته به شرکت جریان پویای تخیل</span><a href="https://plixo.ir" target="_blank" rel="noreferrer">Plixo.ir</a><a href="/#home">بازگشت به بالا ↑</a></div></div></footer>;
}
