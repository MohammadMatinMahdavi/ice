"use client";

import { useState } from "react";
import { ArrowUpLeft, MessageCircle, Plus } from "lucide-react";
import { faqs } from "@/lib/content";
import { padFa } from "@/lib/utils";

export function FaqSection({ telegramHref }: { telegramHref: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section section--tint faq" id="faq" aria-labelledby="faq-title">
      <div className="wrap faq-layout">
        <div className="faq-intro" data-reveal>
          <span className="eyebrow">
            <i aria-hidden="true" />
            راهنمای همکاری
          </span>
          <h2 id="faq-title" className="sec-title">
            پاسخ پرسش‌های <span className="grad">شما</span>
          </h2>
          <p className="sec-lead">
            اطلاعات موردنیاز برای آشنایی با خدمات و روند همکاری با Plixo را اینجا پیدا کنید.
          </p>
          <a href={telegramHref} target="_blank" rel="noreferrer" className="btn btn-ghost">
            سؤال دیگری دارید؟
            <ArrowUpLeft size={16} aria-hidden="true" />
          </a>
          <div className="faq-note">
            <span className="faq-note-icon" aria-hidden="true">
              <MessageCircle size={18} />
            </span>
            <span>
              <b>در ارتباط هستیم</b>
              <small>برای دریافت راهنمایی بیشتر، پیام دهید.</small>
            </span>
          </div>
        </div>

        <div className="faq-panel" data-reveal style={{ "--d": "110ms" } as React.CSSProperties}>
          <div className="faq-panel-head">
            <span>پرسش‌های پرتکرار</span>
            <small>{padFa(faqs.length)} پاسخ</small>
          </div>

          <ul className="faq-list">
            {faqs.map(([question, answer], index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;
              return (
                <li key={question} className={`faq-item${isOpen ? " is-open" : ""}`}>
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      className="faq-question"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                    >
                      <span className="faq-question-index" aria-hidden="true">
                        {padFa(index + 1)}
                      </span>
                      <span className="faq-question-text">{question}</span>
                      <span className="faq-question-icon" aria-hidden="true">
                        <Plus size={17} />
                      </span>
                    </button>
                  </h3>
                  <div
                    className="faq-answer"
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={!isOpen}
                  >
                    <div className="faq-answer-inner">
                      <p>{answer}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
