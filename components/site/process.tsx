import type { CSSProperties } from "react";
import Image from "next/image";
import { Check, type LucideIcon } from "lucide-react";

export type ProcessStepView = {
  key: string;
  numberFa: string;
  numberEn: string;
  title: string;
  desc: string;
  image: string;
  icon: LucideIcon;
};

export function ProcessSection({ steps }: { steps: ProcessStepView[] }) {
  return (
    <section className="section process" id="process" aria-labelledby="process-title">
      <div className="wrap">
        <header className="sec-head" data-reveal>
          <div className="sec-head-main">
            <span className="eyebrow">
              <i aria-hidden="true" />
              مراحل همکاری
            </span>
            <h2 id="process-title" className="sec-title">
              سه مرحله <span className="grad">همکاری</span>
            </h2>
          </div>
          <div className="sec-head-side">
            <p className="sec-lead">
              مسیر همکاری شفاف و مرحله‌به‌مرحله است؛ از اولین پیام تا تحویل نهایی، دقیقاً می‌دانید کجا ایستاده‌اید.
            </p>
          </div>
        </header>

        <ol className="process-grid">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li
                key={step.key}
                className="process-card"
                data-reveal
                style={{ "--d": `${index * 100}ms` } as CSSProperties}
              >
                <article>
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    sizes="(max-width: 720px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="process-card-img"
                  />
                  <span className="process-card-shade" aria-hidden="true" />
                  <div className="process-card-top">
                    <span className="process-card-number" aria-hidden="true">
                      {step.numberFa}
                    </span>
                    <span className="process-card-icon">
                      <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                  </div>
                  <div className="process-card-body">
                    <span className="process-card-step" dir="ltr">
                      {step.numberEn}
                    </span>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                    <span className="process-card-check" aria-hidden="true">
                      <Check size={15} />
                    </span>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
