import type { CSSProperties } from "react";
import { Aperture, ArrowLeft, Bot, Globe, Package, Video, Workflow } from "lucide-react";

const aiServices = [
  {
    icon: Package,
    title: "تصاویر محصول با هوش مصنوعی",
    desc: "تصاویر حرفه‌ای محصول با کیفیت استودیویی، بدون نیاز به عکاسی سنتی.",
    tag: "تصاویر محصول",
    tone: "violet",
    caption: "AI PRODUCT VISUALS",
  },
  {
    icon: Video,
    title: "ویدیو تبلیغاتی و آواتار AI",
    desc: "ویدیوهای تبلیغاتی و پرزنتورهای هوشمند برای معرفی خدمات و محصولات.",
    tag: "ویدیو و آواتار",
    tone: "pink",
    caption: "AI VIDEO & AVATARS",
  },
  {
    icon: Aperture,
    title: "تبلیغات CGI و سه‌بعدی",
    desc: "انیمیشن و تصاویر سه‌بعدی محصول برای کمپین‌هایی که متوقف‌تان می‌کنند.",
    tag: "تبلیغات سه‌بعدی",
    tone: "cyan",
    caption: "CGI & 3D CAMPAIGNS",
  },
  {
    icon: Bot,
    title: "چت‌بات و ایجنت هوشمند",
    desc: "پاسخ‌گویی به مشتریان، دریافت سرنخ و رزرو خودکار در تمام ساعات.",
    tag: "دستیارهای هوشمند",
    tone: "lime",
    caption: "AI AGENTS & CHATBOTS",
  },
  {
    icon: Globe,
    title: "اپلیکیشن و وب‌سایت هوشمند",
    desc: "ابزارهای اختصاصی، وب‌اپلیکیشن و وب‌سایت متناسب با فرایند کسب‌وکار.",
    tag: "وب‌سایت و اپلیکیشن",
    tone: "violet",
    caption: "SMART WEB & APPS",
  },
  {
    icon: Workflow,
    title: "اتوماسیون هوشمند",
    desc: "اتصال ابزارها و خودکارسازی سرنخ‌ها، رزروها و جریان‌های کاری.",
    tag: "خودکارسازی",
    tone: "cyan",
    caption: "SMART AUTOMATION",
  },
] as const;

export function AiServices({ telegramHref }: { telegramHref: string }) {
  return (
    <section className="section ai-services" id="ai-services" aria-labelledby="ai-services-title">
      <div className="wrap">
        <header className="sec-head" data-reveal>
          <div className="sec-head-main">
            <span className="eyebrow">
              <i aria-hidden="true" />
              خدمات تخصصی
            </span>
            <h2 id="ai-services-title" className="sec-title">
              با هوش مصنوعی <span className="grad">چه می‌سازیم؟</span>
            </h2>
          </div>
          <div className="sec-head-side">
            <p className="sec-lead">
              خدمت موردنظر را انتخاب کنید یا نیاز خود را با ما در میان بگذارید. قیمت‌ها پس از بررسی نیاز پروژه اعلام
              می‌شوند.
            </p>
          </div>
        </header>

        <div className="ai-grid">
          {aiServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className={`ai-card spotlight tone-${service.tone}`}
                data-reveal
                style={{ "--d": `${(index % 3) * 80}ms` } as CSSProperties}
              >
                <div className="ai-card-top">
                  <span className="ai-card-icon">
                    <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="ai-card-index" dir="ltr">
                    0{index + 1}
                  </span>
                </div>
                <span className="ai-card-tag">{service.tag}</span>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <div className="ai-card-foot">
                  <span className="ai-card-price">استعلام قیمت</span>
                  <a href={telegramHref} target="_blank" rel="noreferrer" className="ai-card-link">
                    درخواست و مشاوره
                    <ArrowLeft size={16} aria-hidden="true" />
                  </a>
                </div>
                <span className="ai-card-caption" dir="ltr" aria-hidden="true">
                  {service.caption}
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
