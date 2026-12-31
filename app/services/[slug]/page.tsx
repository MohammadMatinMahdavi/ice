import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpLeft, Check, Layers, MessageCircle, Sparkles } from "lucide-react";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { getHomepageImages } from "@/lib/cms";
import { benefitNotes, deliverableNotes } from "@/lib/content";
import { getServiceBySlug, getServiceGroup, getServiceRequestHref, serviceGroups, services } from "@/lib/services";
import { padFa } from "@/lib/utils";

type PageProps = { params: Promise<{ slug: string }> };

export const revalidate = 300;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "خدمت پیدا نشد" };
  const title = `${service.title} | خدمات Plixo`;
  return {
    title: { absolute: title },
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} | Plixo`,
      description: service.summary,
      url: `https://plixo.ir/services/${service.slug}`,
      siteName: "Plixo",
      locale: "fa_IR",
      type: "website",
      images: [{ url: "/brand/og-cover.jpg", width: 1200, height: 630, alt: "Plixo — Creative Intelligence Studio" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title} | Plixo`,
      description: service.summary,
      images: ["/brand/og-cover.jpg"],
    },
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const group = getServiceGroup(service.groupSlug);
  const requestHref = getServiceRequestHref();
  const siblings = group ? group.services.filter((item) => item.slug !== service.slug) : [];
  const currentIndex = group ? group.services.findIndex((item) => item.slug === service.slug) : 0;

  const homepageImages = await getHomepageImages();
  const cmsImage = group
    ? homepageImages.find((image) => image.section === "service" && image.key === group.imageKey)?.image_url
    : undefined;
  const heroImage = cmsImage || group?.fallbackImage || "/media/design.webp";

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.summary,
    url: `https://plixo.ir/services/${service.slug}`,
    provider: { "@type": "Organization", name: "Plixo", url: "https://plixo.ir" },
    category: service.group,
  }).replace(/</g, "\\u003c");

  return (
    <>
      <Header />
      <main id="main-content" className={`service-page tone-${service.tone}`}>
        <section className="service-hero">
          <div className="service-hero-bg" aria-hidden="true">
            <span className="service-blob service-blob-a" />
            <span className="service-blob service-blob-b" />
            <span className="service-grid" />
          </div>

          <div className="wrap">
            <nav className="crumbs" aria-label="مسیر صفحه">
              <Link href="/">خانه</Link>
              <span aria-hidden="true">/</span>
              <Link href="/#services">خدمات</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{service.group}</span>
            </nav>

            <div className="service-hero-grid">
              <div className="service-hero-copy">
                <span className="eyebrow">
                  <i aria-hidden="true" />
                  <span dir="ltr">{service.groupTitleEn}</span>
                </span>
                <span className="service-kicker">
                  {service.group} · خدمت {padFa((currentIndex >= 0 ? currentIndex : 0) + 1)} از {padFa(group?.services.length ?? 1)}
                </span>
                <h1 className="service-title">
                  {service.title}
                  <span className="grad">.</span>
                </h1>
                <p className="service-lead">{service.summary}</p>
                <p className="service-desc">{service.description}</p>

                <div className="service-actions">
                  <a className="btn btn-primary btn-lg" href={requestHref} target="_blank" rel="noreferrer">
                    برای این خدمت گفت‌وگو کنیم
                    <ArrowLeft size={18} aria-hidden="true" />
                  </a>
                  <a className="btn btn-ghost btn-lg" href="#service-details">
                    جزئیات خدمت
                  </a>
                </div>

                <ul className="service-badges">
                  <li>
                    <Sparkles size={15} aria-hidden="true" />
                    طراحی متناسب با هدف شما
                  </li>
                  <li>
                    <Layers size={15} aria-hidden="true" />
                    خلاقیت در کنار فناوری
                  </li>
                  <li>
                    <MessageCircle size={15} aria-hidden="true" />
                    پاسخ‌گویی مستقیم در تلگرام
                  </li>
                </ul>
              </div>

              <div className="service-visual" data-reveal>
                <div className="service-frame">
                  <Image
                    src={heroImage}
                    alt={service.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 960px) 100vw, 520px"
                    className="service-frame-img"
                  />
                  <span className="service-frame-shade" aria-hidden="true" />
                  <span className="service-frame-tag">
                    <Sparkles size={14} aria-hidden="true" />
                    {service.group}
                  </span>
                  <div className="service-frame-cap">
                    <b dir="ltr">{service.tag}</b>
                    <small dir="ltr">PLIXO / SERVICE</small>
                  </div>
                </div>
                <span className="service-orb" aria-hidden="true" />
                <div className="service-float">
                  <b>۲۸</b>
                  <span>
                    خدمت تخصصی
                    <small>در چهار حوزه خلاق</small>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section service-why" id="service-details" aria-labelledby="service-why-title">
          <div className="wrap">
            <header className="sec-head" data-reveal>
              <div className="sec-head-main">
                <span className="eyebrow">
                  <i aria-hidden="true" />
                  چرا Plixo؟
                </span>
                <h2 id="service-why-title" className="sec-title">
                  این خدمت چطور به رشد شما <span className="grad">کمک می‌کند؟</span>
                </h2>
              </div>
              <p className="sec-lead">
                راهکار را بر اساس نیاز واقعی، مخاطب و هدف کسب‌وکار شما طراحی می‌کنیم؛ نه با یک نسخه تکراری برای همه.
              </p>
            </header>

            <div className="service-benefits">
              {service.benefits.map((benefit, index) => (
                <article
                  className="service-benefit spotlight"
                  key={benefit}
                  data-reveal
                  style={{ "--d": `${index * 90}ms` } as CSSProperties}
                >
                  <span className="service-benefit-index" aria-hidden="true">
                    {padFa(index + 1)}
                  </span>
                  <span className="service-benefit-icon" aria-hidden="true">
                    <Check size={18} />
                  </span>
                  <h3>{benefit}</h3>
                  <p>{benefitNotes[index]}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section service-deliver" aria-labelledby="service-deliver-title">
          <div className="wrap service-deliver-grid">
            <div className="service-deliver-copy" data-reveal>
              <span className="eyebrow">
                <i aria-hidden="true" />
                آنچه دریافت می‌کنید
              </span>
              <h2 id="service-deliver-title" className="sec-title">
                از ایده تا خروجی؛
                <br />
                <span className="grad">همه‌چیز شفاف.</span>
              </h2>
              <p className="sec-lead">
                محدوده پروژه و خروجی‌ها از ابتدا مشخص می‌شوند تا در هر مرحله بدانید چه چیزی دریافت می‌کنید.
              </p>

              <ul className="service-deliver-notes">
                {deliverableNotes.map((note) => (
                  <li key={note}>
                    <span aria-hidden="true">
                      <Check size={14} />
                    </span>
                    {note}
                  </li>
                ))}
              </ul>

              <a className="service-inline-link" href={requestHref} target="_blank" rel="noreferrer">
                درباره خروجی‌های پروژه گفت‌وگو کنیم
                <ArrowUpLeft size={16} aria-hidden="true" />
              </a>
            </div>

            <ol className="service-deliver-list" data-reveal style={{ "--d": "110ms" } as CSSProperties}>
              {service.deliverables.map((item, index) => (
                <li key={item}>
                  <span className="service-deliver-num" aria-hidden="true">
                    {padFa(index + 1)}
                  </span>
                  <b>{item}</b>
                  <span className="service-deliver-check" aria-hidden="true">
                    <Check size={16} />
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section service-related" aria-labelledby="service-related-title">
          <div className="wrap">
            <header className="sec-head" data-reveal>
              <div className="sec-head-main">
                <span className="eyebrow">
                  <i aria-hidden="true" />
                  خدمات مرتبط
                </span>
                <h2 id="service-related-title" className="sec-title">
                  در همین حوزه <span className="grad">بیشتر کشف کنید</span>
                </h2>
              </div>
              <div className="sec-head-side">
                <p className="sec-lead">
                  {group ? `سایر خدمات «${group.title}» که می‌توانند در مسیر رشد شما مکمل این خدمت باشند.` : ""}
                </p>
                <Link className="text-link" href="/#services">
                  مشاهده همه ۲۸ خدمت
                  <ArrowLeft size={16} aria-hidden="true" />
                </Link>
              </div>
            </header>

            <div className="related-grid">
              {siblings.map((item, index) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="related-card spotlight"
                  data-reveal
                  style={{ "--d": `${(index % 3) * 80}ms` } as CSSProperties}
                >
                  <small dir="ltr">{item.tag}</small>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <span className="related-card-link">
                    مشاهده خدمت
                    <ArrowLeft size={15} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>

            <div className="related-groups">
              {serviceGroups.map((item) => (
                <Link
                  key={item.slug}
                  href="/#services"
                  className={`related-group tone-${item.tone}${item.slug === service.groupSlug ? " is-current" : ""}`}
                  aria-current={item.slug === service.groupSlug ? "true" : undefined}
                >
                  <item.icon size={17} strokeWidth={1.8} aria-hidden="true" />
                  {item.title}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="section service-cta">
          <div className="wrap">
            <div className="service-cta-panel" data-reveal>
              <span className="service-cta-blob service-cta-blob-a" aria-hidden="true" />
              <span className="service-cta-blob service-cta-blob-b" aria-hidden="true" />
              <span className="eyebrow eyebrow-light">
                <i aria-hidden="true" />
                قدم بعدی شما
              </span>
              <h2 className="sec-title">
                برای <span className="grad">{service.title}</span>
                <br />
                آماده‌ای شروع کنیم؟
              </h2>
              <p>نیاز و ایده‌ات را با ما در میان بگذار. با هم درباره مسیر اجرا، زمان‌بندی و برآورد اولیه صحبت می‌کنیم.</p>
              <div className="service-cta-actions">
                <a className="btn btn-primary btn-lg" href={requestHref} target="_blank" rel="noreferrer">
                  <MessageCircle size={18} aria-hidden="true" />
                  درخواست مشاوره و شروع همکاری
                </a>
                <Link className="btn btn-ghost btn-lg" href="/#contact">
                  راه‌های ارتباطی Plixo
                </Link>
              </div>
              <small className="service-cta-note">مشاوره اولیه · بررسی نیاز · پیشنهاد مسیر اجرا</small>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
    </>
  );
}
