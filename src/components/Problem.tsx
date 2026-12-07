"use client";

import { useLanguage } from "./LanguageProvider";

export default function Problem() {
  const { t } = useLanguage();
  const cert = t.problem.cert;

  return (
    <section className="py-24 lg:py-36">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl sm:text-5xl font-bold leading-[1.08] tracking-[-0.025em]">
          {t.problem.headline.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        <div className="grid lg:grid-cols-12 gap-x-10 mt-12 lg:mt-16">
          {/* Certifikat ako vlastna karta, bez loga Aibility (to az po ich suhlase). */}
          <div className="lg:col-span-4 order-last lg:order-first mt-16 lg:mt-0">
            <div className="relative border-3 border-signal p-6 mt-7 max-w-[22rem]">
              <span className="detect-tag">{cert.tag}</span>
              <p className="text-ash">{t.hero.name}</p>
              <p className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight">
                {cert.level}
              </p>
              <p className="mt-4 text-2xl font-bold tracking-tight text-signal tabular-nums">
                {cert.score}
              </p>
              <p className="mt-4 text-sm text-ash leading-relaxed">{cert.meta}</p>
              <a
                href={cert.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-5 font-medium underline underline-offset-4 hover:text-signal transition-colors"
              >
                {cert.verify} →
              </a>
            </div>
          </div>
          <div className="lg:col-span-8">
            <p className="text-lg sm:text-xl text-ash leading-relaxed max-w-[38rem]">
              {t.problem.text}
            </p>
            <p className="mt-10 text-2xl sm:text-3xl font-bold tracking-tight text-signal max-w-[38rem]">
              {t.problem.question}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
