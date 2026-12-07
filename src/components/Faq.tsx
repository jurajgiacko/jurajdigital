"use client";

import { useLanguage } from "./LanguageProvider";
import Rich from "./Rich";

export default function Faq() {
  const { t } = useLanguage();

  return (
    <section id="otazky" className="py-24 lg:py-32 border-t border-line">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-x-10 gap-y-10">
          <h2 className="lg:col-span-4 text-3xl sm:text-5xl font-bold tracking-[-0.025em]">
            {t.faq.title}
          </h2>
          <dl className="lg:col-span-8 border-b border-line">
            {t.faq.items.map((item) => (
              <div key={item.q} className="py-6 border-t border-line">
                <dt className="text-xl sm:text-2xl font-semibold tracking-tight mb-2">
                  {item.q}
                </dt>
                <dd className="text-lg text-ash leading-relaxed max-w-[38rem]">
                  <Rich text={item.a} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
