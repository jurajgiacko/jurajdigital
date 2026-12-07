"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";

export default function Talks() {
  const { t } = useLanguage();

  return (
    <section id="prednasky" className="py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] mb-12 lg:mb-16">
          {t.talks.title}
        </h2>

        <div>
          {t.talks.items.map((item) => (
            <div key={item.name} className="py-8 border-t border-line">
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-snug max-w-4xl mb-3">
                {item.name}
              </h3>
              <p className="text-lg text-ash leading-relaxed max-w-[38rem]">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 pt-8 border-t border-line">
          <p className="text-lg text-ash">{t.talks.last}</p>
          <Link
            href="/#kontakt"
            className="inline-flex justify-center px-7 py-4 bg-signal text-ink font-semibold hover:bg-paper transition-colors shrink-0"
          >
            {t.talks.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
