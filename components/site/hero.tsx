import Image from "next/image";
import { ArrowDown, ArrowLeft, Bot, Clapperboard, Code2, Instagram, Palette, Send } from "lucide-react";
import { heroCapabilities } from "@/lib/content";

export type HeroChannel = {
  key: string;
  name: string;
  href: string;
  handle: string;
  image: string;
};

type HeroProps = {
  telegram: HeroChannel;
  instagram: HeroChannel;
};

const statItems = [
  { value: "۲۸", label: "خدمت تخصصی", caption: "SPECIALIST SERVICES" },
  { value: "۴", label: "حوزه تخصصی", caption: "CREATIVE FIELDS" },
  { value: "۳", label: "مرحله شفاف همکاری", caption: "CLEAR WORKFLOW" },
] as const;

/**
 * The hero stage is a "light engine": the Plixo monolith refracts a single
 * source of light into four discipline beams. Coordinates live in a 600×640
 * space shared by the SVG beam map and the node anchors.
 */
const beams = [
  {
    key: "design",
    tone: "violet",
    color: "#9d8cff",
    d: "M348 320 C 280 262, 286 96, 216 71",
    x2: 216,
    y2: 71,
    title: "طراحی و هویت بصری",
    caption: "DESIGN & IDENTITY",
    Icon: Palette,
  },
  {
    key: "development",
    tone: "cyan",
    color: "#4fd1ff",
    d: "M348 320 C 292 312, 262 226, 204 222",
    x2: 204,
    y2: 222,
    title: "توسعه و فناوری",
    caption: "ENGINEERING",
    Icon: Code2,
  },
  {
    key: "content",
    tone: "pink",
    color: "#ff7eb6",
    d: "M348 320 C 290 330, 264 376, 210 372",
    x2: 210,
    y2: 372,
    title: "محتوا، ویدیو و رشد",
    caption: "CONTENT & GROWTH",
    Icon: Clapperboard,
  },
  {
    key: "ai",
    tone: "lime",
    color: "#b6f36b",
    d: "M348 320 C 292 372, 294 508, 228 526",
    x2: 228,
    y2: 526,
    title: "هوش مصنوعی و اتوماسیون",
    caption: "AI & AUTOMATION",
    Icon: Bot,
  },
] as const;

export function Hero({ telegram, instagram }: HeroProps) {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-blob hero-blob-a" />
        <span className="hero-blob hero-blob-b" />
        <span className="hero-blob hero-blob-c" />
        <span className="hero-spot hero-spot-a" />
        <span className="hero-spot hero-spot-b" />
        <span className="hero-grid" />
        <span className="hero-noise" />
      </div>

      <div className="wrap">
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="hero-badge" style={{ "--i": 0 } as React.CSSProperties}>
              <span className="pulse-dot" aria-hidden="true" />
              <span className="hero-badge-en" dir="ltr">
                PLIXO CREATIVE STUDIO
              </span>
              <span className="hero-badge-sep" aria-hidden="true" />
              <span>استودیو خلاقیت، فناوری و هوش مصنوعی</span>
            </p>

            <h1 id="hero-title" className="hero-title" style={{ "--i": 1 } as React.CSSProperties}>
              ایده‌های بزرگ،
              <br />
              <span className="grad">تجربه‌های ماندگار</span>
            </h1>

            <p className="hero-lead" style={{ "--i": 2 } as React.CSSProperties}>
              از تصویر و ویدیو تا برندینگ و سیستم‌های هوشمند؛ برای رشد کسب‌وکارت، راه‌حل خلاق می‌سازیم.
            </p>

            <ul className="hero-chips" aria-label="حوزه‌های تخصصی پلیکسو" style={{ "--i": 3 } as React.CSSProperties}>
              {heroCapabilities.map((capability) => (
                <li key={capability}>{capability}</li>
              ))}
            </ul>

            <div className="hero-connect" style={{ "--i": 4 } as React.CSSProperties}>
              <a
                className="hero-cta hero-cta-telegram"
                href={telegram.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`گفت‌وگو در تلگرام با ${telegram.handle}`}
              >
                <span className="hero-cta-icon" aria-hidden="true">
                  <Send size={21} strokeWidth={2} />
                </span>
                <span className="hero-cta-copy">
                  <b>گفت‌وگو در تلگرام</b>
                  <small>
                    <span dir="ltr">{telegram.handle}</span> · پاسخ‌گویی مستقیم
                  </small>
                </span>
                <ArrowLeft className="hero-cta-arrow" size={19} aria-hidden="true" />
              </a>

              <a
                className="hero-cta hero-cta-instagram"
                href={instagram.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`اینستاگرام Plixo با شناسه ${instagram.handle}`}
              >
                <span className="hero-cta-icon" aria-hidden="true">
                  <Instagram size={21} strokeWidth={2} />
                </span>
                <span className="hero-cta-copy">
                  <b>اینستاگرام Plixo</b>
                  <small>
                    <span dir="ltr">{instagram.handle}</span> · نمونه‌کارها
                  </small>
                </span>
                <ArrowLeft className="hero-cta-arrow" size={19} aria-hidden="true" />
              </a>
            </div>

            <div className="hero-under" style={{ "--i": 5 } as React.CSSProperties}>
              <a className="hero-explore" href="#services">
                کشف ۲۸ خدمت Plixo
                <ArrowDown size={16} aria-hidden="true" />
              </a>
              <p className="hero-note">بدون واسطه؛ مستقیم با تیم Plixo صحبت کنید.</p>
            </div>
          </div>

          <div className="hero-stage" aria-hidden="true">
            <span className="hero-stage-halo" />
            <span className="hero-floor" />

            <svg className="hero-map" viewBox="0 0 600 640" preserveAspectRatio="none" focusable="false">
              <defs>
                <radialGradient id="hero-origin-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
                  <stop offset="28%" stopColor="#c4b5fd" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#7c5cff" stopOpacity="0" />
                </radialGradient>
                {beams.map((beam) => (
                  <linearGradient
                    key={beam.key}
                    id={`hero-beam-${beam.key}`}
                    gradientUnits="userSpaceOnUse"
                    x1="348"
                    y1="320"
                    x2={beam.x2}
                    y2={beam.y2}
                  >
                    <stop offset="0%" stopColor={beam.color} stopOpacity="0.08" />
                    <stop offset="55%" stopColor={beam.color} stopOpacity="0.55" />
                    <stop offset="100%" stopColor={beam.color} stopOpacity="1" />
                  </linearGradient>
                ))}
              </defs>

              {beams.map((beam, beamIndex) => (
                <g key={beam.key} className="hero-beam">
                  <path d={beam.d} className="hero-beam-glow" stroke={beam.color} />
                  <path d={beam.d} className="hero-beam-line" stroke={`url(#hero-beam-${beam.key})`} />
                  <path
                    d={beam.d}
                    pathLength={100}
                    className="hero-beam-pulse"
                    style={{ animationDelay: `${beamIndex * 0.7}s` }}
                  />
                </g>
              ))}

              <circle cx="348" cy="320" r="46" fill="url(#hero-origin-glow)" />
              <circle cx="348" cy="320" r="18" className="hero-origin-ring" />
              <circle cx="348" cy="320" r="4.5" fill="#ffffff" className="hero-origin-core" />
            </svg>

            <div className="prism">
              <div className="prism-glass">
                <span className="prism-edge" />
                <span className="prism-sheen" />
                <Image
                  src="/brand/plixo-logo.webp"
                  alt=""
                  width={280}
                  height={299}
                  priority
                  sizes="(max-width: 1023px) 200px, 220px"
                  className="prism-logo"
                />
                <span className="prism-plate">
                  <b>PLIXO</b>
                  <small>CREATIVE INTELLIGENCE</small>
                </span>
              </div>
              <span className="prism-shadow" />
            </div>

            <div className="hero-nodes">
              {beams.map(({ key, tone, title, caption, Icon }) => (
                <div key={key} className={`hero-node hero-node-${key} tone-${tone}`}>
                  <span className="hero-node-icon">
                    <Icon size={17} strokeWidth={1.8} />
                  </span>
                  <span className="hero-node-copy">
                    <b>{title}</b>
                    <small dir="ltr">{caption}</small>
                  </span>
                </div>
              ))}
            </div>

            <span className="hero-spark hero-spark-a">✦</span>
            <span className="hero-spark hero-spark-b">✦</span>
          </div>
        </div>

        <dl className="hero-stats">
          {statItems.map((item, index) => (
            <div className="hero-stat" key={item.label} data-reveal style={{ "--d": `${index * 90}ms` } as React.CSSProperties}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
              <small dir="ltr">{item.caption}</small>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
