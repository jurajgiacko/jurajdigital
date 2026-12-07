"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "./LanguageProvider";
import Arrow from "./Arrow";
import Tag from "./Tag";

// Maly graf nad kazdym dokazom. Cisla sa citaju z textu dokazu, nic sa nepise dvakrat.
function Viz({ index, value }: { index: number; value: string }) {
  const n = (value.match(/\d+/g) || []).map(Number);
  if (index === 0)
    return (
      <div className="viz viz-bars" aria-hidden="true">
        <i className="hot" style={{ ["--v" as string]: `${n[0]}%` }} />
      </div>
    );
  if (index === 1)
    return (
      <div className="viz viz-bars" aria-hidden="true">
        <i style={{ ["--v" as string]: `${n[0]}%` }} />
        <i className="hot" style={{ ["--v" as string]: `${n[1]}%` }} />
      </div>
    );
  if (index === 2)
    return (
      <div className="viz viz-units" aria-hidden="true">
        <span>
          {Array.from({ length: n[0] }, (_, i) => (
            <b key={i} style={{ ["--i" as string]: i }} />
          ))}
        </span>
        <span>
          {Array.from({ length: n[1] }, (_, i) => (
            <em key={i} style={{ ["--i" as string]: i }} />
          ))}
        </span>
      </div>
    );
  return (
    <div className="viz viz-ticks" aria-hidden="true">
      {Array.from({ length: n[0] }, (_, i) => (
        <b key={i} style={{ ["--i" as string]: i }} />
      ))}
    </div>
  );
}

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="hero">
      <div className="site-wrap hero-main">
        <div className="hero-copy">
          <p className="hero-name">{t.hero.name}</p>
          <h1 className="hero-h1">
            {t.hero.headline.map((line, i) => (
              <span key={i} className="hero-line" style={{ ["--i" as string]: i }}>
                <span>{line}</span>
              </span>
            ))}
          </h1>
          <p className="hero-sub">{t.hero.sub}</p>
          <div className="hero-cta">
            <Link href="/#ponuka" className="btn" data-mag>
              <span>{t.hero.cta_offer}</span>
              <i>
                <Arrow />
              </i>
            </Link>
            <Link href="/#ako-to-bezi" className="ulink">
              {t.hero.cta_how}
            </Link>
          </div>
        </div>

        {/* Fotka ako zaber z kamery: po nacitani cez nu prejde skener a detekcia sa zamkne.
            Plny ramcek = clovek, prerusovany = agenti. */}
        <div className="shot hero-shot">
          <div className="shot-photo" data-par="0.05">
            <Image
              src="/images/juraj-giacko.png"
              alt="Juraj Giacko"
              fill
              priority
              sizes="(max-width: 820px) 92vw, 520px"
            />
          </div>
          <div className="shot-shade" />
          <div className="shot-scan" />
          <div className="lock" style={{ left: "15%", top: "14%", width: "78%", height: "83%" }}>
            <Tag label={t.hero.tag_person} />
          </div>
          <div
            className="shot-agents"
            style={{ left: "44%", top: "46%", width: "48%", height: "23%" }}
          >
            <svg className="dash" preserveAspectRatio="none" aria-hidden="true">
              <rect width="100%" height="100%" />
            </svg>
            <Tag label={t.hero.tag_agents} className="tag--right" />
          </div>
        </div>
      </div>

      <dl className="site-wrap proof">
        {t.proof.map((item, i) => (
          <div
            key={i}
            className="proof-item"
            data-rv
            style={{ ["--d" as string]: `${i * 90}ms` }}
          >
            <Viz index={i} value={item.value} />
            <dt>{item.value}</dt>
            <dd>
              {item.label}
              {item.note && <small>{item.note}</small>}
              {item.link && (
                <a href={item.link.href} target="_blank" rel="noopener noreferrer">
                  {item.link.text}
                </a>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
