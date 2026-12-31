"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ChevronDown, Menu, Sparkles, X } from "lucide-react";
import { serviceGroups } from "@/lib/services";

const sectionLinks = [
  { id: "portfolio", label: "نمونه‌کارها" },
  { id: "ai-services", label: "خدمات هوشمند" },
  { id: "process", label: "فرآیند همکاری" },
  { id: "faq", label: "سؤالات متداول" },
] as const;

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const servicesRef = useRef<HTMLDivElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const megaTriggerRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const closeTimer = useRef<number | null>(null);

  const closeMenus = useCallback(() => {
    setMegaOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
  }, []);

  useEffect(() => {
    closeMenus();
  }, [pathname, closeMenus]);

  // A single passive scroll listener drives the condensed header + progress line.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const next = y > 24;
      setScrolled((current) => (current === next ? current : next));
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressRef.current?.style.setProperty("--progress", max > 0 ? String(Math.min(1, Math.max(0, y / max))) : "0");
    };
    const request = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  // Escape + outside pointer close any open navigation layer.
  useEffect(() => {
    if (!megaOpen && !mobileOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (megaOpen && !servicesRef.current?.contains(target)) setMegaOpen(false);
      if (mobileOpen && !mobilePanelRef.current?.contains(target) && !burgerRef.current?.contains(target)) {
        setMobileOpen(false);
        setMobileServicesOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMegaOpen(false);
      setMobileOpen(false);
      setMobileServicesOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [megaOpen, mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (!query.matches) return;
      setMobileOpen(false);
      setMobileServicesOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(
    () => () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    },
    [],
  );

  const cancelClose = () => {
    if (!closeTimer.current) return;
    window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  const openMega = () => {
    cancelClose();
    setMegaOpen(true);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setMegaOpen(false), 170);
  };
  const toggleMega = () => {
    cancelClose();
    setMegaOpen((value) => !value);
  };

  const hrefFor = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  const handleAnchor = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    closeMenus();
    if (!isHome) return; // Next.js navigates to /#id from service pages.
    event.preventDefault();
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: scrollBehavior() });
      window.history.replaceState(null, "", "/");
      return;
    }
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}${megaOpen ? " is-mega-open" : ""}`}>
      <span className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <div className="wrap site-header-inner">
        <div className="nav-shell">
          <Link
            href="/"
            className="brand"
            aria-label="Plixo — بازگشت به صفحه اصلی"
            onClick={(event) => {
              closeMenus();
              if (!isHome) return;
              event.preventDefault();
              window.scrollTo({ top: 0, behavior: scrollBehavior() });
              window.history.replaceState(null, "", "/");
            }}
          >
            <Image
              src="/brand/plixo-logo.webp"
              alt=""
              width={44}
              height={47}
              priority
              sizes="44px"
              className="brand-logo"
            />
            <span className="brand-text">
              PLIXO
              <small>CREATIVE STUDIO</small>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="منوی اصلی">
            <Link href={hrefFor("home")} className="nav-link" onClick={(event) => handleAnchor(event, "home")}>
              خانه
            </Link>

            <div
              className={`nav-services${megaOpen ? " is-open" : ""}`}
              ref={servicesRef}
              onMouseEnter={openMega}
              onMouseLeave={scheduleClose}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setMegaOpen(false);
              }}
              onKeyDown={(event) => {
                if (event.key !== "Escape") return;
                setMegaOpen(false);
                megaTriggerRef.current?.focus();
              }}
            >
              <button
                type="button"
                ref={megaTriggerRef}
                className="nav-link nav-services-trigger"
                aria-expanded={megaOpen}
                aria-haspopup="true"
                aria-controls="services-mega"
                onClick={toggleMega}
              >
                خدمات
                <ChevronDown size={15} aria-hidden="true" className="nav-chevron" />
              </button>

              {megaOpen && (
                <div className="mega" id="services-mega" role="region" aria-label="فهرست خدمات پلیکسو">
                  <aside className="mega-feature">
                    <span className="mega-feature-tag">
                      <Sparkles size={13} aria-hidden="true" />
                      PLIXO / 28 SERVICES
                    </span>
                    <h3>خدمات هوشمند، خلاق و اختصاصی</h3>
                    <p>از ایده‌پردازی و طراحی تا توسعه، تولید محتوا و اتوماسیون؛ همه‌چیز برای رشد کسب‌وکار در یک مسیر.</p>
                    <Link href={hrefFor("contact")} className="mega-feature-cta" onClick={(event) => handleAnchor(event, "contact")}>
                      درخواست مشاوره
                      <ArrowLeft size={15} aria-hidden="true" />
                    </Link>
                    <small>مشاوره اولیه · متناسب با نیاز شما</small>
                  </aside>

                  <div className="mega-columns">
                    {serviceGroups.map((group) => {
                      const Icon = group.icon;
                      return (
                        <section className={`mega-group tone-${group.tone}`} key={group.slug}>
                          <h4>
                            <span className="mega-group-icon">
                              <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
                            </span>
                            {group.title}
                          </h4>
                          <ul>
                            {group.services.map((service) => (
                              <li key={service.slug}>
                                <Link href={`/services/${service.slug}`} className="mega-link" onClick={() => setMegaOpen(false)}>
                                  <span className="mega-link-dot" aria-hidden="true" />
                                  {service.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </section>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {sectionLinks.map((link) => (
              <Link key={link.id} href={hrefFor(link.id)} className="nav-link" onClick={(event) => handleAnchor(event, link.id)}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="nav-actions">
            <Link href={hrefFor("contact")} className="btn btn-primary nav-cta" onClick={(event) => handleAnchor(event, "contact")}>
              شروع پروژه
            </Link>
            <button
              type="button"
              ref={burgerRef}
              className="nav-burger"
              aria-label={mobileOpen ? "بستن منو" : "باز کردن منو"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              onClick={() => {
                setMegaOpen(false);
                setMobileOpen((value) => !value);
                setMobileServicesOpen(false);
              }}
            >
              {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="mobile-nav" id="mobile-nav" ref={mobilePanelRef}>
            <nav className="mobile-nav-links" aria-label="منوی موبایل">
              <Link href={hrefFor("home")} className="mobile-link" onClick={(event) => handleAnchor(event, "home")}>
                خانه
                <ArrowLeft size={16} aria-hidden="true" />
              </Link>

              <div className="mobile-services">
                <button
                  type="button"
                  className="mobile-link mobile-services-toggle"
                  aria-expanded={mobileServicesOpen}
                  aria-controls="mobile-services-list"
                  onClick={() => setMobileServicesOpen((value) => !value)}
                >
                  خدمات
                  <span className="mobile-services-meta">
                    ۲۸ خدمت
                    <ChevronDown size={16} aria-hidden="true" className={mobileServicesOpen ? "is-open" : ""} />
                  </span>
                </button>
                {mobileServicesOpen && (
                  <div className="mobile-services-list" id="mobile-services-list">
                    {serviceGroups.map((group) => {
                      const Icon = group.icon;
                      return (
                        <section className={`mobile-group tone-${group.tone}`} key={group.slug}>
                          <h4>
                            <Icon size={15} aria-hidden="true" />
                            {group.title}
                          </h4>
                          <div className="mobile-group-links">
                            {group.services.map((service) => (
                              <Link key={service.slug} href={`/services/${service.slug}`} onClick={closeMenus}>
                                {service.title}
                              </Link>
                            ))}
                          </div>
                        </section>
                      );
                    })}
                  </div>
                )}
              </div>

              {sectionLinks.map((link) => (
                <Link key={link.id} href={hrefFor(link.id)} className="mobile-link" onClick={(event) => handleAnchor(event, link.id)}>
                  {link.label}
                  <ArrowLeft size={16} aria-hidden="true" />
                </Link>
              ))}
              <Link href={hrefFor("contact")} className="mobile-link" onClick={(event) => handleAnchor(event, "contact")}>
                تماس
                <ArrowLeft size={16} aria-hidden="true" />
              </Link>
            </nav>

            <div className="mobile-nav-foot">
              <Link href={hrefFor("contact")} className="btn btn-primary btn-block" onClick={(event) => handleAnchor(event, "contact")}>
                شروع پروژه
                <ArrowLeft size={17} aria-hidden="true" />
              </Link>
              <p>پاسخ‌گویی مستقیم در تلگرام و اینستاگرام Plixo</p>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
