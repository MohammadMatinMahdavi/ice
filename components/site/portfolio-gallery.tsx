"use client";

import { useMemo, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpLeft, Images } from "lucide-react";
import { faNumber } from "@/lib/utils";

export type PortfolioItem = {
  key: string;
  title: string;
  type: string;
  image: string;
  slug: string;
  groupSlug: string;
};

const groupLabels: Record<string, string> = {
  design: "طراحی و هویت بصری",
  development: "توسعه و فناوری",
  content: "محتوا و رشد",
  ai: "هوش مصنوعی",
};

const filterOrder = ["design", "development", "content", "ai"] as const;

export function PortfolioGallery({ items }: { items: PortfolioItem[] }) {
  const [filter, setFilter] = useState<string>("all");

  const counts = useMemo(() => {
    const base: Record<string, number> = { all: items.length };
    for (const item of items) base[item.groupSlug] = (base[item.groupSlug] ?? 0) + 1;
    return base;
  }, [items]);

  const visible = useMemo(
    () => (filter === "all" ? items : items.filter((item) => item.groupSlug === filter)),
    [filter, items],
  );

  return (
    <section className="section section--tint portfolio" id="portfolio" aria-labelledby="portfolio-title">
      <div className="wrap">
        <header className="sec-head" data-reveal>
          <div className="sec-head-main">
            <span className="eyebrow">
              <i aria-hidden="true" />
              نمونه‌کارهای منتخب
            </span>
            <h2 id="portfolio-title" className="sec-title">
              پروژه‌های <span className="grad">منتخب</span>
            </h2>
          </div>
          <div className="sec-head-side">
            <p className="sec-lead">
              مجموعه‌ای از نمونه‌کارها و مفاهیم بصری در چهار حوزه تخصصی؛ برای دیدن جزئیات هر خدمت، روی نمونه‌کار کلیک
              کنید.
            </p>
            <a className="text-link" href="#contact">
              همکاری روی پروژه بعدی
              <ArrowLeft size={16} aria-hidden="true" />
            </a>
          </div>
        </header>

        {items.length > 0 ? (
          <>
            <div className="pf-toolbar" data-reveal>
              <div className="pf-filters" role="group" aria-label="فیلتر نمونه‌کارها بر اساس حوزه">
                <button
                  type="button"
                  className={`pf-filter${filter === "all" ? " is-active" : ""}`}
                  aria-pressed={filter === "all"}
                  onClick={() => setFilter("all")}
                >
                  همه
                  <span>{faNumber(counts.all ?? 0)}</span>
                </button>
                {filterOrder.map((slug) => (
                  <button
                    key={slug}
                    type="button"
                    className={`pf-filter${filter === slug ? " is-active" : ""}`}
                    aria-pressed={filter === slug}
                    onClick={() => setFilter(slug)}
                    disabled={!counts[slug]}
                  >
                    {groupLabels[slug]}
                    <span>{faNumber(counts[slug] ?? 0)}</span>
                  </button>
                ))}
              </div>
              <p className="pf-count" aria-live="polite">
                <Images size={16} aria-hidden="true" />
                نمایش {faNumber(visible.length)} نمونه‌کار
              </p>
            </div>

            <div className="pf-grid" key={filter}>
              {visible.map((item, index) => (
                <Link
                  key={item.key}
                  href={`/services/${item.slug}`}
                  className="pf-card"
                  style={{ "--i": Math.min(index, 11) } as CSSProperties}
                  aria-label={`${item.title} — مشاهده خدمت`}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="pf-img"
                  />
                  <span className="pf-shade" aria-hidden="true" />
                  <span className="pf-arrow" aria-hidden="true">
                    <ArrowUpLeft size={16} />
                  </span>
                  <span className="pf-meta">
                    <small>{item.type}</small>
                    <b>{item.title}</b>
                  </span>
                </Link>
              ))}
            </div>
          </>
        ) : (
          <p className="pf-empty" data-reveal>
            نمونه‌کارها پس از ثبت تصاویر در فضای Plixo نمایش داده می‌شوند.
          </p>
        )}
      </div>
    </section>
  );
}
