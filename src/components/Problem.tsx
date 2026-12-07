"use client";

import { useLanguage } from "./LanguageProvider";
import Tag from "./Tag";

export default function Problem() {
  const { t } = useLanguage();
  const cert = t.problem.cert;

  // Slova nadpisu sa rozsvecuju so skrolovanim, kazde ma svoje poradie.
  const split = t.problem.headline.map((line) => line.split(" "));
  const before = (l: number) => split.slice(0, l).reduce((n, words) => n + words.length, 0);
  const lines = split.map((words, l) => ({ words, start: before(l) }));
  const count = before(split.length);

  return (
    <section className="problem">
      <div className="site-wrap">
        <h2 className="problem-statement" data-lit style={{ ["--n" as string]: count }}>
          {lines.map(({ words, start }, l) => (
            <span key={l}>
              {words.map((word, i) => (
                <span key={i} style={{ ["--i" as string]: start + i }}>
                  {word}{" "}
                </span>
              ))}
            </span>
          ))}
        </h2>

        <div className="problem-grid">
          {/* Certifikat ako vlastna karta, bez loga Aibility (to az po ich suhlase). */}
          <div className="cert" data-rv>
            <div className="cert-card">
              <p className="cert-name">{t.hero.name}</p>
              <p className="cert-level">{cert.level}</p>
              <p className="cert-score">{cert.score}</p>
              <div className="cert-meter" aria-hidden="true">
                <i />
              </div>
              <p className="cert-meta">{cert.meta}</p>
              <a href={cert.href} target="_blank" rel="noopener noreferrer" className="ulink">
                {cert.verify}
              </a>
            </div>
            <div className="lock">
              <Tag label={cert.tag} />
            </div>
          </div>

          <div className="problem-copy">
            <p data-rv>{t.problem.text}</p>
            <p className="problem-question" data-rv>
              {t.problem.question}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
