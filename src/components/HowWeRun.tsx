"use client";

import { Fragment } from "react";
import { useLanguage } from "./LanguageProvider";
import Rich from "./Rich";

export default function HowWeRun() {
  const { t } = useLanguage();
  const last = t.how.items.length - 1;

  return (
    <section id="ako-to-bezi" className="py-24 lg:py-32 border-t border-line">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] mb-12 lg:mb-16">
          {t.how.title}
        </h2>

        {/* Posledny riadok (co este nefunguje) ma prerusovanu ciaru: nie je hotove. */}
        <dl>
          {t.how.items.map((item, i) => (
            <Fragment key={item.name}>
              {/* Nastroje su pred poslednym riadkom: len nazvy, bez log. */}
              {i === last && (
                <div className="grid lg:grid-cols-12 gap-x-10 gap-y-4 py-7 border-t border-line">
                  <dt className="lg:col-span-4 text-xl sm:text-2xl font-semibold tracking-tight">
                    {t.how.tools.title}
                  </dt>
                  <dd className="lg:col-span-8 max-w-[38rem]">
                    <ul className="space-y-3">
                      {t.how.tools.groups.map((group) => (
                        <li
                          key={group.label}
                          className="grid sm:grid-cols-[12rem_1fr] gap-x-6 gap-y-1 sm:items-baseline"
                        >
                          <span className="font-mono text-sm text-ash">
                            {group.label}
                          </span>
                          <span className="text-lg leading-relaxed">
                            {group.items.join(" · ")}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              )}
              <div
                className={`grid lg:grid-cols-12 gap-x-10 gap-y-2 py-7 border-t ${
                  i === last ? "border-dashed border-signal" : "border-line"
                }`}
              >
                <dt className="lg:col-span-4 text-xl sm:text-2xl font-semibold tracking-tight">
                  {item.name}
                </dt>
                <dd className="lg:col-span-8 text-lg text-ash leading-relaxed max-w-[38rem]">
                  <Rich text={item.text} />
                </dd>
              </div>
            </Fragment>
          ))}
        </dl>

        <p className="mt-10 text-ash">{t.how.credit}</p>
      </div>
    </section>
  );
}
