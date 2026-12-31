"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpLeft } from "lucide-react";
import { serviceGroups } from "@/lib/services";
import { padFa } from "@/lib/utils";

type ServicesExplorerProps = {
  images: Record<string, string>;
  telegramHref: string;
};

export function ServicesExplorer({ images, telegramHref }: ServicesExplorerProps) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const group = serviceGroups[active];
  const Icon = group.icon;
  const image = images[group.imageKey] ?? group.fallbackImage;

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = serviceGroups.length;
    let next = index;
    if (event.key === "ArrowLeft" || event.key === "ArrowDown") next = (index + 1) % count;
    else if (event.key === "ArrowRight" || event.key === "ArrowUp") next = (index - 1 + count) % count;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = count - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className="section services" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <header className="sec-head" data-reveal>
          <div className="sec-head-main">
            <span className="eyebrow">
              <i aria-hidden="true" />
              آنچه خلق می‌کنیم
            </span>
            <h2 id="services-title" className="sec-title">
              از ایده تا <span className="grad">اثرگذاری</span>
            </h2>
          </div>
          <p className="sec-lead">
            چهار مسیر تخصصی برای خلق تجربه‌های متمایز و توسعه برند شما؛ ۲۸ خدمت تخصصی که هر کدام برای یک نیاز واقعی
            طراحی شده‌اند.
          </p>
        </header>

        <div className="explorer" data-reveal style={{ "--d": "110ms" } as CSSProperties}>
          <div className="explorer-tabs" role="tablist" aria-label="حوزه‌های تخصصی" aria-orientation="vertical">
            {serviceGroups.map((item, index) => {
              const TabIcon = item.icon;
              const selected = index === active;
              return (
                <button
                  key={item.slug}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`explorer-tab-${item.slug}`}
                  aria-selected={selected}
                  aria-controls={`explorer-panel-${item.slug}`}
                  tabIndex={selected ? 0 : -1}
                  className={`explorer-tab tone-${item.tone}${selected ? " is-active" : ""}`}
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                >
                  <span className="explorer-tab-index">{padFa(index + 1)}</span>
                  <span className="explorer-tab-icon">
                    <TabIcon size={20} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="explorer-tab-copy">
                    <b>{item.title}</b>
                    <small dir="ltr">{item.titleEn}</small>
                  </span>
                  <span className="explorer-tab-count">{padFa(item.services.length)} خدمت</span>
                  <ArrowLeft size={18} className="explorer-tab-arrow" aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <div
            key={group.slug}
            className={`explorer-panel tone-${group.tone}`}
            role="tabpanel"
            id={`explorer-panel-${group.slug}`}
            aria-labelledby={`explorer-tab-${group.slug}`}
          >
            <div className="explorer-media" aria-hidden="true">
              <Image
                src={image}
                alt=""
                fill
                sizes="(max-width: 960px) 100vw, 860px"
                className="explorer-media-img"
              />
            </div>
            <div className="explorer-shade" aria-hidden="true" />

            <div className="explorer-inner">
              <div className="explorer-panel-head">
                <span className="explorer-panel-tag">
                  <Icon size={15} strokeWidth={1.8} aria-hidden="true" />
                  {group.tagline}
                </span>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
              </div>

              <ul className="explorer-list">
                {group.services.map((service, index) => (
                  <li key={service.slug} style={{ "--i": index } as CSSProperties}>
                    <Link href={`/services/${service.slug}`} className="explorer-link">
                      <span className="explorer-link-dot" aria-hidden="true" />
                      <span className="explorer-link-title">{service.title}</span>
                      <small dir="ltr">{service.tag}</small>
                      <ArrowLeft size={15} aria-hidden="true" className="explorer-link-arrow" />
                    </Link>
                  </li>
                ))}
              </ul>

              <a className="explorer-panel-foot" href={telegramHref} target="_blank" rel="noreferrer">
                برای انتخاب خدمت مناسب راهنمایی می‌خواهید؟
                <ArrowUpLeft size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
