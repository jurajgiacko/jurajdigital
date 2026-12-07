"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "./LanguageProvider";
import Detect from "./Detect";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="pt-28 lg:pt-36">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-x-10 gap-y-14 items-center">
          {/* Text */}
          <div className="lg:col-span-8">
            <p className="text-lg font-medium text-ash mb-5">{t.hero.name}</p>
            <h1 className="text-[clamp(1.9rem,8.4vw,4rem)] lg:text-[clamp(3.25rem,5.5vw,4.25rem)] font-bold leading-[1.04] tracking-[-0.03em] mb-8">
              {t.hero.headline.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <p className="text-lg sm:text-xl text-ash leading-relaxed max-w-[34rem] mb-10">
              {t.hero.sub}
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-x-8 gap-y-4">
              <Link
                href="/#ponuka"
                className="inline-flex justify-center px-7 py-4 bg-signal text-ink font-semibold hover:bg-paper transition-colors"
              >
                {t.hero.cta_offer}
              </Link>
              <Link
                href="/#ako-to-bezi"
                className="inline-flex justify-center py-2 font-medium text-paper underline decoration-line decoration-2 underline-offset-8 hover:decoration-signal transition-colors"
              >
                {t.hero.cta_how}
              </Link>
            </div>
          </div>

          {/* Fotka s detekcnymi ramcekmi: plny = clovek, prerusovany = agenti */}
          <div className="lg:col-span-4">
            <div className="relative aspect-[2/3] w-full max-w-[22rem] mx-auto lg:ml-auto lg:mr-0">
              <Image
                src="/images/juraj-giacko.png"
                alt="Juraj Giacko"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 352px, 352px"
              />
              <div className="absolute inset-0 bg-ink/15" />
              <Detect
                label={t.hero.tag_person}
                delay="0.5s"
                style={{ left: "15%", top: "14%", width: "78%", height: "83%" }}
              />
              <Detect
                label={t.hero.tag_agents}
                dashed
                tagRight
                delay="1s"
                style={{ left: "44%", top: "46%", width: "48%", height: "23%" }}
              />
            </div>
          </div>
        </div>

        {/* Dokazy */}
        <dl className="mt-20 lg:mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-line">
          {t.proof.map((item) => (
            <div
              key={item.value}
              className="py-8 sm:pr-8 border-b border-line lg:border-b-0 lg:border-l lg:first:border-l-0 lg:pl-8 lg:first:pl-0"
            >
              <dt className="text-3xl lg:text-4xl font-bold tracking-tight tabular-nums whitespace-nowrap mb-3">
                {item.value}
              </dt>
              <dd className="text-ash leading-snug">
                {item.label}
                {item.note && (
                  <span className="block text-sm mt-3">{item.note}</span>
                )}
                {item.link && (
                  <a
                    href={item.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-sm mt-3 underline underline-offset-4 hover:text-paper transition-colors"
                  >
                    {item.link.text}
                  </a>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
