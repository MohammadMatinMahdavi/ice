import { ArrowLeft, Check, Sparkles } from "lucide-react";
import { aiPoints } from "@/lib/content";

export function ProductPromo({ telegramHref }: { telegramHref: string }) {
  return (
    <section className="section promo" aria-labelledby="promo-title">
      <div className="wrap">
        <div className="promo-panel" data-reveal>
          <span className="promo-blob promo-blob-a" aria-hidden="true" />
          <span className="promo-blob promo-blob-b" aria-hidden="true" />
          <span className="promo-grid" aria-hidden="true" />

          <div className="promo-copy">
            <span className="eyebrow eyebrow-light">
              <i aria-hidden="true" />
              فراتر از خلاقیت
            </span>
            <h2 id="promo-title" className="sec-title">
              یک گام فراتر؛
              <br />
              <span className="grad">سیستم‌های هوشمند</span> برای کسب‌وکارها
            </h2>
            <p className="promo-lead">
              از چت‌بات و ایجنت‌های پاسخ‌گو تا اتوماسیون فرایندها و ابزارهای اختصاصی؛ راهکارهایی که کارهای روزمره را
              ساده‌تر می‌کنند.
            </p>

            <ul className="promo-points">
              {aiPoints.map((point) => {
                const Icon = point.icon;
                return (
                  <li key={point.title}>
                    <span className="promo-point-icon">
                      <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span>
                      <b>{point.title}</b>
                      <small>{point.text}</small>
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="promo-actions">
              <a className="btn btn-primary btn-lg" href={telegramHref} target="_blank" rel="noreferrer">
                مشاوره راهکار هوشمند
                <ArrowLeft size={18} aria-hidden="true" />
              </a>
              <a className="btn btn-ghost btn-lg" href="#ai-services">
                خدمات هوش مصنوعی
              </a>
            </div>
          </div>

          <div className="promo-visual" aria-hidden="true">
            <div className="dash">
              <div className="dash-top">
                <span className="dash-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="dash-title">سامانه‌های هوشمند پلیکسو</span>
                <span className="dash-live">
                  <i />
                  LIVE
                </span>
              </div>

              <div className="dash-hero">
                <div className="dash-stat">
                  <small>مشتریان بالقوه</small>
                  <b dir="ltr">+۱۲۸٪</b>
                  <em>این ماه</em>
                </div>
                <div className="dash-chart">
                  {[38, 54, 44, 68, 58, 82, 96].map((height, index) => (
                    <i key={index} style={{ "--h": `${height}%` } as React.CSSProperties} />
                  ))}
                </div>
              </div>

              <div className="dash-rows">
                <div className="dash-row">
                  <span className="dash-row-icon">
                    <Sparkles size={15} />
                  </span>
                  <b>دستیار هوشمند</b>
                  <em className="is-on">فعال</em>
                </div>
                <div className="dash-row">
                  <span className="dash-row-icon">
                    <Check size={15} />
                  </span>
                  <b>فرایند کاری</b>
                  <em>آماده</em>
                </div>
                <div className="dash-row">
                  <span className="dash-row-icon">
                    <Sparkles size={15} />
                  </span>
                  <b>گزارش خودکار</b>
                  <em className="is-on">هر روز</em>
                </div>
              </div>

              <div className="dash-foot">
                <span>نمای نمونه از داشبورد هوشمند</span>
                <span dir="ltr">PLIXO AI SYSTEMS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
