import type { CSSProperties } from "react";
import { ArrowLeft, Clapperboard, Megaphone, Palette, ShoppingBag } from "lucide-react";
import { padFa } from "@/lib/utils";

const categories = [
  {
    icon: Palette,
    title: "طراحی",
    caption: "DESIGN",
    tone: "violet",
    items: [
      "طراحی پست و استوری شبکه‌های اجتماعی",
      "لوگو و هویت بصری برند",
      "پرزنتیشن و پروفایل شرکتی",
      "طراحی چاپ و بسته‌بندی",
      "طراحی غرفه و نمایشگاه",
    ],
  },
  {
    icon: Clapperboard,
    title: "ویدیو و موشن",
    caption: "VIDEO & MOTION",
    tone: "pink",
    items: [
      "ریلز و ویدیوهای کوتاه",
      "ویدیو معرفی و تبلیغاتی",
      "موشن لوگو و موشن گرافیک",
      "سناریو و ایده‌پردازی تبلیغاتی",
      "تولید ویدیو و عکاسی",
    ],
  },
  {
    icon: Megaphone,
    title: "مارکتینگ و رشد",
    caption: "MARKETING & GROWTH",
    tone: "cyan",
    items: [
      "مدیریت ماهانه شبکه‌های اجتماعی",
      "تبلیغات و کمپین‌های دیجیتال",
      "سئو محلی و پروفایل کسب‌وکار",
      "کپی‌رایتینگ و تولید محتوا",
      "تحلیل و استراتژی شبکه‌های اجتماعی",
    ],
  },
  {
    icon: ShoppingBag,
    title: "وب و تجارت الکترونیک",
    caption: "WEB & COMMERCE",
    tone: "lime",
    items: [
      "طراحی وب‌سایت و لندینگ‌پیج",
      "راه‌اندازی فروشگاه آنلاین",
      "طراحی UI/UX",
      "بهینه‌سازی تجربه خرید",
    ],
  },
] as const;

const request = (service: string) => `https://t.me/plixo_ir?text=${encodeURIComponent(service)}`;

export function CreativeServices() {
  return (
    <section className="section creative-services" id="creative-services" aria-labelledby="creative-title">
      <div className="wrap">
        <header className="sec-head" data-reveal>
          <div className="sec-head-main">
            <span className="eyebrow">
              <i aria-hidden="true" />
              خلاقیت و بازاریابی
            </span>
            <h2 id="creative-title" className="sec-title">
              خدمات خلاقانه و تخصصی <span className="grad">برای رشد برند</span>
            </h2>
          </div>
          <div className="sec-head-side">
            <p className="sec-lead">خدمات شفاف، قابل سفارش و متناسب با نیاز برند؛ برای دریافت قیمت، خدمت موردنظر را انتخاب کنید.</p>
          </div>
        </header>

        <div className="cat-grid">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <article
                key={category.title}
                className={`cat-card spotlight tone-${category.tone}`}
                data-reveal
                style={{ "--d": `${(index % 2) * 90}ms` } as CSSProperties}
              >
                <header className="cat-card-head">
                  <span className="cat-card-icon">
                    <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <div className="cat-card-title">
                    <h3>{category.title}</h3>
                    <small dir="ltr">{category.caption}</small>
                  </div>
                  <span className="cat-card-index">{padFa(index + 1)}</span>
                </header>

                <ul className="cat-list">
                  {category.items.map((item) => (
                    <li key={item}>
                      <span className="cat-list-dot" aria-hidden="true" />
                      <span className="cat-list-title">{item}</span>
                      <a href={request(item)} target="_blank" rel="noreferrer" className="cat-list-link">
                        استعلام قیمت
                        <ArrowLeft size={14} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>

                <footer className="cat-card-foot">
                  <a href={request(category.title)} target="_blank" rel="noreferrer" className="cat-card-detail">
                    مشاهده جزئیات و سفارش
                    <ArrowLeft size={15} aria-hidden="true" />
                  </a>
                </footer>
              </article>
            );
          })}
        </div>

        <div className="budget-banner" data-reveal>
          <div className="budget-banner-copy">
            <span className="budget-banner-mark" aria-hidden="true">
              ✦
            </span>
            <div>
              <b>برای انتخاب خدمت مناسب به راهنمایی نیاز دارید؟</b>
              <p>اهداف و بودجه خود را مطرح کنید تا مسیر مناسب را پیشنهاد دهیم.</p>
            </div>
          </div>
          <a className="btn btn-primary" href={request("پیشنهاد خدمات و بودجه")} target="_blank" rel="noreferrer">
            دریافت پیشنهاد
            <ArrowLeft size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
