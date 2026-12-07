"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";
import Rich from "./Rich";

// Ponuka a "Pre koho" su jedina svetla cast webu: ponuka, podla ktorej sa clovek rozhoduje.
export default function Offer() {
  const { t } = useLanguage();

  return (
    <div className="on-paper bg-paper text-ink">
      <section id="ponuka" className="pt-24 lg:pt-32 pb-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-x-10 gap-y-4 items-end mb-12 lg:mb-16">
            <h2 className="lg:col-span-4 text-3xl sm:text-5xl font-bold tracking-[-0.025em]">
              {t.offer.title}
            </h2>
            <p className="lg:col-span-8 text-lg sm:text-xl text-zinc-600">
              {t.offer.intro}
            </p>
          </div>

          <div className="border-t-2 border-ink">
            {t.offer.items.map((item) => (
              <div
                key={item.name}
                className="grid lg:grid-cols-12 gap-x-10 gap-y-3 py-8 border-b border-zinc-300 last:border-b-2 last:border-ink"
              >
                <h3 className="lg:col-span-4 text-xl sm:text-2xl font-semibold tracking-tight">
                  {item.name}
                </h3>
                <p
                  className={`text-lg text-zinc-600 leading-relaxed ${
                    item.price ? "lg:col-span-5" : "lg:col-span-8 max-w-[38rem]"
                  }`}
                >
                  <Rich text={item.text} />
                </p>
                {/* Ceny su od 7. 12. 2026 vypnute. Stlpec sa ukaze, ked polozka dostane price. */}
                {item.price && (
                  <div className="lg:col-span-3 lg:text-right tabular-nums">
                    <p className="text-2xl sm:text-3xl font-bold tracking-tight">
                      <Rich text={item.price} />
                    </p>
                    {item.price_note && (
                      <p className="mt-1 text-base text-zinc-600">
                        {item.price_note}
                      </p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mt-8">
            <p className="text-lg font-medium max-w-[38rem]">
              {t.offer.capacity}
            </p>
            <Link
              href="/#kontakt"
              className="inline-flex justify-center px-7 py-4 bg-ink text-paper font-semibold hover:bg-zinc-700 transition-colors shrink-0"
            >
              {t.offer.cta}
            </Link>
          </div>
        </div>
      </section>

      <section className="pb-24 lg:pb-32">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] mb-12">
            {t.fit.title}
          </h2>
          <div className="grid lg:grid-cols-2 gap-x-10 gap-y-12">
            {[
              { title: t.fit.yes_title, items: t.fit.yes },
              { title: t.fit.no_title, items: t.fit.no },
            ].map((col) => (
              <div key={col.title}>
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight pb-5 border-b-2 border-ink">
                  {col.title}
                </h3>
                <ul>
                  {col.items.map((item) => (
                    <li
                      key={item}
                      className="py-5 border-b border-zinc-300 text-lg text-zinc-600 leading-relaxed"
                    >
                      <Rich text={item} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
