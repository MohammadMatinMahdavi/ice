
"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { serviceGroups } from "@/lib/services";
import { Menu, X, Sparkles, Bot } from "lucide-react";

type HeaderProps = { onReveal?: () => void };

const groups = serviceGroups;

export function Header({ onReveal }: HeaderProps) {
  const router = useRouter();
  const [navigatingService, setNavigatingService] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopMegaOpen, setDesktopMegaOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const megaCloseTimer = useRef<number | null>(null);
  const openMega = () => { if (megaCloseTimer.current) window.clearTimeout(megaCloseTimer.current); setDesktopMegaOpen(true); };
  const scheduleMegaClose = () => { if (megaCloseTimer.current) window.clearTimeout(megaCloseTimer.current); megaCloseTimer.current = window.setTimeout(() => setDesktopMegaOpen(false), 260); };
  const navigateToService = (slug: string, title: string) => {
    setNavigatingService(title);
    setDesktopMegaOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
    router.push(`/services/${slug}`);
  };

  const go = (selector: string) => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
    setDesktopMegaOpen(false);
    if (window.location.pathname !== "/") {
      window.location.href = `/?section=${encodeURIComponent(selector.replace("#", ""))}${selector}`;
      return;
    }
    onReveal?.();
    window.setTimeout(() => {
      document.querySelector(selector)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 180);
  };

  return (
    <header className="site-header">
      <div className="container">
        {navigatingService && (
          <div className="service-navigation-loader" role="status" aria-live="polite">
            <span className="service-navigation-spinner" aria-hidden="true" />
            <strong>در حال ورود به {navigatingService}</strong>
            <span>لطفاً چند لحظه صبر کنید</span>
          </div>
        )}
        <div className="nav-shell">
          <a href="/#home" className="brand-lockup" aria-label="Plixo Creative Studio">
            <img className="brand-logo" src="/api/homepage-images/file/brand/plixo-logo.png" alt="" width={42} height={42} />
            <span>PLIXO<small>CREATIVE STUDIO</small></span>
          </a>

          <nav className="desktop-nav" aria-label="منوی اصلی">
            <a href="/#home">خانه</a>
            <div className={"nav-services-wrap" + (desktopMegaOpen ? " is-open" : "")}>
              <button
                type="button"
                className="nav-services-trigger"
                aria-expanded={desktopMegaOpen}
                aria-haspopup="true"
                onMouseEnter={openMega}
                onMouseLeave={scheduleMegaClose}
                onFocus={() => setDesktopMegaOpen(true)}
                onClick={() => setDesktopMegaOpen((value) => !value)}
              >
                خدمات 
              </button>
              <AnimatePresence>
              {desktopMegaOpen && (
                <motion.div onMouseEnter={openMega} onMouseLeave={scheduleMegaClose} className="services-mega" initial={{ opacity: 0, y: -14, scale: .985, filter: "blur(5px)" }} animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0, y: -9, scale: .99, filter: "blur(3px)" }} transition={{ duration: .42, ease: [.22, 1, .36, 1] }}>
                  <aside className="services-mega-feature">
                    <span className="services-feature-tag"><Sparkles size={13} /> PLIXO / SERVICES</span>
                    <div className="services-feature-icon"><Bot size={27} /></div>
                    <h3>خدمات هوشمند، خلاق و اختصاصی</h3>
                    <p>از ایده‌پردازی و طراحی تا توسعه، تولید محتوا و اتوماسیون؛ همه‌چیز برای رشد کسب‌وکار در یک مسیر.</p>
                    <a href="/#contact" onClick={() => setDesktopMegaOpen(false)}>
                      درخواست مشاوره 
                    </a>
                    <small>مشاوره اولیه · متناسب با نیاز شما</small>
                  </aside>
                  <div className="services-mega-columns">
                    {groups.map((group) => {
                      const Icon = group.icon;
                      return (
                        <section className="services-mega-group" key={group.title}>
                          <h4><Icon size={17} />{group.title}</h4>
                          <ul>
                            {group.services.map((service) => (
                              <li key={service.slug}>
                                <Link href={`/services/${service.slug}`} onClick={(event) => { event.preventDefault(); navigateToService(service.slug, service.title); }}>
                                  <span>{service.title}<small>{group.title}</small></span>
                                  
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </section>
                      );
                    })}
                  </div>
                </motion.div>
              )}
              </AnimatePresence>
            </div>
            <a href="/#portfolio" onClick={(event) => { event.preventDefault(); go("#portfolio"); }}>نمونه‌کارها</a>
            <a href="/#faq" onClick={(event) => { event.preventDefault(); go("#faq"); }}>سؤالات</a>
            <a href="/#contact" onClick={(event) => { event.preventDefault(); go("#contact"); }}>تماس</a>
          </nav>

          <a href="/#contact" className="button button-primary nav-cta" onClick={(event) => { event.preventDefault(); go("#contact"); }}>
            شروع پروژه
          </a>

          <button
            className="mobile-toggle"
            type="button"
            aria-label={mobileOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((value) => !value)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <AnimatePresence>
        {mobileOpen && (
          <motion.nav className="mobile-nav" aria-label="منوی موبایل" initial={{ opacity: 0, y: -8, height: 0 }} animate={{ opacity: 1, y: 0, height: "auto" }} exit={{ opacity: 0, y: -8, height: 0 }} transition={{ duration: .22, ease: [.22, 1, .36, 1] }}>
            <a href="/#home" onClick={() => setMobileOpen(false)}>خانه</a>
            <button
              className="mobile-services-trigger"
              type="button"
              aria-expanded={mobileServicesOpen}
              onClick={() => setMobileServicesOpen((value) => !value)}
            >
              <span>خدمات</span>
              
            </button>
            {mobileServicesOpen && (
              <div className="mobile-services-list">
                {groups.map((group) => {
                  const Icon = group.icon;
                  return (
                    <section key={group.title}>
                      <b><Icon size={15} />{group.title}</b>
                      {group.services.map((service) => (
                        <Link href={`/services/${service.slug}`} key={service.slug} onClick={(event) => { event.preventDefault(); navigateToService(service.slug, service.title); }}>
                          {service.title}
                        </Link>
                      ))}
                    </section>
                  );
                })}
              </div>
            )}
            <a href="/#portfolio" onClick={(event) => { event.preventDefault(); go("#portfolio"); }}>نمونه‌کارها</a>
            <a href="/#faq" onClick={(event) => { event.preventDefault(); go("#faq"); }}>سؤالات</a>
            <a href="/#contact" onClick={(event) => { event.preventDefault(); go("#contact"); }}>تماس</a>
            <a href="/#contact" className="mobile-project-cta" onClick={(event) => { event.preventDefault(); go("#contact"); }}>
              شروع پروژه
            </a>
          </motion.nav>
        )}
        </AnimatePresence>
      </div>

    </header>
  );
}
