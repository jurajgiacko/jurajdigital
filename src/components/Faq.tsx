"use client";

import { useLanguage } from "./LanguageProvider";
import Rich from "./Rich";

export default function Faq() {
  const { t } = useLanguage();

  return (
    <section id="otazky" className="faq">
      <div className="site-wrap faq-grid">
        <h2 className="h2">{t.faq.title}</h2>
        <dl className="faq-list">
          {t.faq.items.map((item, i) => (
            <div key={i} className="faq-item" data-rv>
              <dt>{item.q}</dt>
              <dd>
                <Rich text={item.a} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
