import { ArrowLeft, ArrowUpLeft } from "lucide-react";
import type { SocialPlatform } from "@/components/site/social-presence";

type ContactCtaProps = {
  telegramHref: string;
  instagramHref: string;
  channels: SocialPlatform[];
};

export function ContactCta({ telegramHref, instagramHref, channels }: ContactCtaProps) {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="contact-panel" data-reveal>
          <span className="contact-blob contact-blob-a" aria-hidden="true" />
          <span className="contact-blob contact-blob-b" aria-hidden="true" />
          <span className="contact-grid" aria-hidden="true" />

          <span className="eyebrow eyebrow-light">
            <i aria-hidden="true" />
            شروع یک همکاری تازه
          </span>
          <h2 id="contact-title" className="sec-title">
            ترجیح می‌دهید از کجا شروع کنیم؟
            <br />
            <span className="grad">گفت‌وگو را آغاز کنیم</span>
          </h2>
          <p className="contact-lead">برای دریافت راهکار و برآورد اولیه، کافی است پیام دهید.</p>

          <div className="contact-actions">
            <a className="btn btn-primary btn-lg" href={telegramHref} target="_blank" rel="noreferrer">
              گفت‌وگو با Plixo
              <ArrowLeft size={18} aria-hidden="true" />
            </a>
            <a className="btn btn-ghost btn-lg" href={instagramHref} target="_blank" rel="noreferrer">
              پیام در اینستاگرام
              <ArrowUpLeft size={17} aria-hidden="true" />
            </a>
          </div>

          <ul className="contact-channels" aria-label="پیام‌رسان‌های پلیکسو">
            {channels.map((channel) => (
              <li key={channel.key}>
                <a href={channel.href} target="_blank" rel="noreferrer">
                  {channel.name}
                  <small dir="ltr">{channel.handle}</small>
                </a>
              </li>
            ))}
          </ul>

          <small className="contact-note">پاسخ‌گویی از طریق راه‌های ارتباطی ثبت‌شده</small>
        </div>
      </div>
    </section>
  );
}
