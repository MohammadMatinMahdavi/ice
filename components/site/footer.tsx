import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpLeft } from "lucide-react";
import { serviceGroups } from "@/lib/services";

const quickLinks = [
  { href: "/#services", label: "خدمات" },
  { href: "/#portfolio", label: "نمونه‌کارها" },
  { href: "/#ai-services", label: "خدمات هوشمند" },
  { href: "/#process", label: "فرآیند همکاری" },
  { href: "/#faq", label: "سؤالات متداول" },
] as const;

const contactLinks = [
  { href: "https://t.me/plixo_ir", label: "تلگرام Plixo" },
  { href: "https://www.instagram.com/plixo.ir/", label: "اینستاگرام Plixo" },
  { href: "https://eitaa.com/plixo_ir", label: "ایتا Plixo" },
  { href: "https://plixo.ir", label: "Plixo.ir" },
] as const;

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <Link href="/" className="brand" aria-label="Plixo Creative Studio">
              <Image src="/brand/plixo-logo.webp" alt="" width={46} height={49} sizes="46px" className="brand-logo" />
              <span className="brand-text">
                PLIXO
                <small>CREATIVE STUDIO</small>
              </span>
            </Link>
            <p>پیوند خلاقیت، فناوری و راهکارهای اثرگذار؛ برای رشد کسب‌وکار شما.</p>
            <a className="footer-brand-cta" href="https://t.me/plixo_ir" target="_blank" rel="noreferrer">
              شروع گفت‌وگو در تلگرام
              <ArrowUpLeft size={15} aria-hidden="true" />
            </a>
          </div>

          <nav className="footer-col" aria-label="دسترسی سریع">
            <b>دسترسی سریع</b>
            {quickLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>

          <nav className="footer-col" aria-label="حوزه‌های تخصصی">
            <b>حوزه‌های تخصصی</b>
            {serviceGroups.map((group) => (
              <Link key={group.slug} href="/#services">
                {group.title}
              </Link>
            ))}
          </nav>

          <nav className="footer-col" aria-label="ارتباط با ما">
            <b>ارتباط با ما</b>
            {contactLinks.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Plixo Studio. All rights reserved.</span>
          <span className="footer-affiliation">وابسته به شرکت جریان پویای تخیل</span>
          <Link className="footer-top-link" href="/#home">
            بازگشت به بالا
            <ArrowUp size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
