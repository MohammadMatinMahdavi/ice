import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowDownLeft, ArrowUpLeft, Check, MessageCircle, Sparkles } from "lucide-react";
import { Header } from "@/components/ice/header";
import { Footer } from "@/components/ice/content-sections";
import { SmoothScroll } from "@/components/smooth-scroll";
import { getServiceBySlug, getServiceRequestHref, services } from "@/lib/services";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "خدمت پیدا نشد | Plixo" };
  return {
    title: `${service.title} | خدمات Plixo`,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} | Plixo`,
      description: service.summary,
      url: `https://plixo.ir/services/${service.slug}`,
      siteName: "Plixo",
      images: [{ url: service.image, alt: service.imageAlt }],
    },
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const requestHref = getServiceRequestHref(service.title);

  return (
    <>
      <SmoothScroll />
      <Header onReveal={() => undefined} />
      <main className="service-page">
        <section className="service-hero">
          <div className="container service-hero-grid">
            <div className="service-hero-copy">
              <Link href="/#services" className="service-back-link"><ArrowUpLeft size={15} /> بازگشت به خدمات Plixo</Link>
              <span className="eyebrow"><span className="eyebrow-mark" /> PLIXO / {service.tag}</span>
              <span className="service-kicker">{service.group}</span>
              <h1>{service.title}<span className="gradient-type">.</span></h1>
              <p className="service-lead">{service.summary}</p>
              <p className="service-description">{service.description}</p>
              <div className="service-hero-actions">
                <a href={requestHref} className="button button-primary">برای این خدمت با ما صحبت کنید <ArrowUpLeft size={17} /></a>
                <a href="#service-details" className="service-text-link">جزئیات خدمت <ArrowDownLeft size={15} /></a>
              </div>
              <div className="service-proof"><span><i /> طراحی متناسب با هدف شما</span><span>CREATIVE × TECHNOLOGY</span></div>
            </div>
            <div className="service-hero-visual">
              <div className="service-image-frame">
                <img src={service.image} alt={service.imageAlt} />
                <div className="service-image-shade" />
                <span className="service-image-label"><Sparkles size={14} /> MADE TO MOVE YOUR BRAND</span>
              </div>
              <div className="service-visual-note"><b>PLIXO</b><span>راهکار خلاق، نتیجه‌محور و اختصاصی</span></div>
              <span className="service-visual-orbit" aria-hidden="true" />
            </div>
          </div>
        </section>

        <section className="service-details hm-section" id="service-details">
          <div className="container">
            <div className="service-section-heading">
              <span className="eyebrow"><span className="eyebrow-mark" /> WHY PLIXO</span>
              <h2>این خدمت چطور به رشد شما <span className="gradient-type">کمک می‌کند؟</span></h2>
              <p>راهکار را بر اساس نیاز واقعی، مخاطب و هدف کسب‌وکار شما طراحی می‌کنیم؛ نه با یک نسخه تکراری برای همه.</p>
            </div>
            <div className="service-benefit-grid">
              {service.benefits.map((benefit, index) => (
                <article className="service-benefit-card" key={benefit}>
                  <span className="service-benefit-index">0{index + 1}</span>
                  <span className="service-benefit-check"><Check size={17} /></span>
                  <h3>{benefit}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="service-deliverables hm-section">
          <div className="container service-deliverables-grid">
            <div>
              <span className="eyebrow"><span className="eyebrow-mark" /> WHAT YOU GET</span>
              <h2>از ایده تا خروجی؛<br /><span className="gradient-type">همه‌چیز شفاف.</span></h2>
              <p>محدوده پروژه و خروجی‌ها از ابتدا مشخص می‌شوند تا در هر مرحله بدانید چه چیزی دریافت می‌کنید.</p>
              <a href={requestHref} className="service-inline-cta">درباره خروجی‌های پروژه گفت‌وگو کنیم <ArrowUpLeft size={16} /></a>
            </div>
            <div className="service-deliverable-list">
              {service.deliverables.map((item, index) => (
                <div className="service-deliverable-row" key={item}>
                  <span>0{index + 1}</span><b>{item}</b><Check size={17} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="service-contact" id="service-contact">
          <div className="container">
            <div className="service-contact-panel">
              <div className="service-contact-glow" aria-hidden="true" />
              <span className="eyebrow"><span className="eyebrow-mark" /> YOUR NEXT MOVE STARTS HERE</span>
              <h2>برای <span className="gradient-type">{service.title}</span><br />آماده‌ای شروع کنیم؟</h2>
              <p>نیاز و ایده‌ات را با ما در میان بگذار. با هم درباره مسیر اجرا، زمان‌بندی و برآورد اولیه صحبت می‌کنیم.</p>
              <div className="service-contact-actions">
                <a href={requestHref} className="button button-primary service-contact-button"><MessageCircle size={18} /> درخواست مشاوره و شروع همکاری <ArrowUpLeft size={17} /></a>
                <Link href="/#contact" className="service-contact-secondary">راه‌های ارتباطی Plixo</Link>
              </div>
              <small>مشاوره اولیه · بررسی نیاز · پیشنهاد مسیر اجرا</small>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
