"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";
import Arrow from "./Arrow";
import Rich from "./Rich";

const Check = () => (
  <svg viewBox="0 0 22 22" aria-hidden="true">
    <path d="M3.5 11.5 9 17 18.5 5.5" fill="none" stroke="currentColor" strokeWidth="2.6" />
  </svg>
);

const Cross = () => (
  <svg viewBox="0 0 22 22" aria-hidden="true">
    <path d="M5 5 17 17M17 5 5 17" fill="none" stroke="currentColor" strokeWidth="2.6" />
  </svg>
);

// Ponuka a "Pre koho" su jedina svetla cast webu: ponuka, podla ktorej sa clovek rozhoduje.
export default function Offer() {
  const { t } = useLanguage();

  return (
    <div className="on-paper">
      <section id="ponuka" className="offer">
        <div className="site-wrap">
          <div className="offer-head">
            <h2 className="h2" data-rv>
              {t.offer.title}
            </h2>
            <p className="offer-intro" data-rv>
              {t.offer.intro}
            </p>
          </div>

          {/* Cely riadok vedie na kontakt. */}
          <div className="offer-list">
            {t.offer.items.map((item, i) => (
              <article key={i} className={`offer-row${item.price ? " offer-row--price" : ""}`}>
                <h3 className="offer-name">
                  <Link href="/#kontakt">{item.name}</Link>
                </h3>
                <p className="offer-text">
                  <Rich text={item.text} />
                </p>
                {/* Ceny su od 7. 12. 2026 vypnute. Stlpec sa ukaze, ked polozka dostane price. */}
                {item.price && (
                  <div className="offer-price">
                    <p>
                      <Rich text={item.price} />
                    </p>
                    {item.price_note && <p>{item.price_note}</p>}
                  </div>
                )}
                <span className="offer-go" aria-hidden="true">
                  <Arrow />
                </span>
              </article>
            ))}
          </div>

          <div className="offer-foot">
            <p className="offer-capacity">{t.offer.capacity}</p>
            <Link href="/#kontakt" className="btn btn--ink" data-mag>
              <span>{t.offer.cta}</span>
              <i>
                <Arrow />
              </i>
            </Link>
          </div>
        </div>
      </section>

      <section className="fit">
        <div className="site-wrap">
          <h2 className="h2" data-rv>
            {t.fit.title}
          </h2>
          <div className="fit-grid">
            {[
              { title: t.fit.yes_title, items: t.fit.yes, yes: true },
              { title: t.fit.no_title, items: t.fit.no, yes: false },
            ].map((col, c) => (
              <div
                key={c}
                className={`fit-card${col.yes ? " fit-card--yes" : ""}`}
                data-rv
                style={{ ["--d" as string]: `${c * 110}ms` }}
              >
                <h3>{col.title}</h3>
                <ul>
                  {col.items.map((item, i) => (
                    <li key={i}>
                      {col.yes ? <Check /> : <Cross />}
                      <span>
                        <Rich text={item} />
                      </span>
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
