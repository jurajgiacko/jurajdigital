"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";
import Arrow from "./Arrow";

export default function Talks() {
  const { t } = useLanguage();

  return (
    <section id="prednasky" className="talks">
      <div className="site-wrap">
        <h2 className="h2" data-rv>
          {t.talks.title}
        </h2>

        {/* Kazda prednaska je titulny slajd: meno recnika, cislo slajdu, nazov. */}
        <div className="talk-grid">
          {t.talks.items.map((item, i) => (
            <article
              key={i}
              className="talk"
              data-rv
              style={{ ["--d" as string]: `${i * 100}ms` }}
            >
              <div className="talk-slide">
                <p className="talk-chrome" aria-hidden="true">
                  <span>{t.hero.name}</span>
                  <span>
                    {i + 1}/{t.talks.items.length}
                  </span>
                </p>
                <h3 className="talk-name">{item.name}</h3>
                <div className="lock" />
              </div>
              <p className="talk-text">{item.text}</p>
            </article>
          ))}
        </div>

        <div className="talks-foot">
          <p>{t.talks.last}</p>
          <Link href="/#kontakt" className="btn" data-mag>
            <span>{t.talks.cta}</span>
            <i>
              <Arrow />
            </i>
          </Link>
        </div>
      </div>
    </section>
  );
}
