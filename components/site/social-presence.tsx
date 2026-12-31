import Image from "next/image";
import { ArrowUpLeft } from "lucide-react";

export type SocialPlatform = {
  key: string;
  name: string;
  href: string;
  handle: string;
  image: string;
};

const tones: Record<string, string> = {
  bale: "cyan",
  soroush: "violet",
  eitaa: "pink",
};

export function SocialPresence({ platforms }: { platforms: SocialPlatform[] }) {
  return (
    <section className="section social" id="social" aria-labelledby="social-title">
      <div className="wrap">
        <header className="sec-head sec-head--center" data-reveal>
          <div className="sec-head-main">
            <span className="eyebrow">
              <i aria-hidden="true" />
              راه‌های ارتباطی دیگر
            </span>
            <h2 id="social-title" className="sec-title">
              در این پیام‌رسان‌ها هم <span className="grad">پاسخ‌گوی شما هستیم</span>
            </h2>
          </div>
          <p className="sec-lead">برای ارتباط و پیگیری، حساب رسمی Plixo را در این پیام‌رسان‌ها دنبال کنید.</p>
        </header>

        <div className="social-grid">
          {platforms.map((platform, index) => (
            <a
              key={platform.key}
              className={`social-card spotlight tone-${tones[platform.key] ?? "violet"}`}
              href={platform.href}
              target="_blank"
              rel="noreferrer"
              data-reveal
              style={{ "--d": `${index * 90}ms` } as React.CSSProperties}
            >
              <span className="social-card-logo">
                <Image src={platform.image} alt="" width={44} height={44} sizes="44px" />
              </span>
              <span className="social-card-copy">
                <b>{platform.name}</b>
                <small dir="ltr">{platform.handle}</small>
              </span>
              <span className="social-card-arrow" aria-hidden="true">
                <ArrowUpLeft size={17} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
