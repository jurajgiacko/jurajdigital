"use client";

import Image from "next/image";
import { useLanguage } from "./LanguageProvider";
import Tag from "./Tag";

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="o-mne" className="about">
      <div className="site-wrap about-grid">
        {/* Rovnaky zaber ako v hero: skener a detekcia sa spustia, ked fotka pride do zaberu. */}
        <div className="shot about-shot" data-rv="mark">
          <div className="shot-photo" data-par="0.06">
            <Image
              src="/images/juraj-gravel.jpg"
              alt="Juraj Giacko na bicykli"
              fill
              sizes="(max-width: 820px) 92vw, 520px"
            />
          </div>
          <div className="shot-shade" />
          <div className="shot-scan" />
          <div className="lock" style={{ left: "20%", top: "9%", width: "39%", height: "86%" }}>
            <Tag label={t.about.tag} />
          </div>
        </div>

        <div>
          <h2 className="h2" data-rv>
            {t.about.title}
          </h2>
          <p className="about-text" data-rv>
            {t.about.text}
          </p>
        </div>
      </div>
    </section>
  );
}
