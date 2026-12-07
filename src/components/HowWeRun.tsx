"use client";

import { useLanguage } from "./LanguageProvider";
import Rich from "./Rich";

export default function HowWeRun() {
  const { t } = useLanguage();
  // Prva polozka je firemna pamat, posledna je to, co este nefunguje. Medzi nimi su procesy.
  const [memory, ...rest] = t.how.items;
  const processes = rest.slice(0, -1);
  const unfinished = rest[rest.length - 1];

  return (
    <section id="ako-to-bezi" className="how">
      <div className="site-wrap">
        <h2 className="h2" data-rv>
          {t.how.title}
        </h2>

        {/* Pamat je stred, procesy z nej cerpaju. */}
        <article className="how-mem" data-rv>
          <h3>{memory.name}</h3>
          <p>
            <Rich text={memory.text} />
          </p>
          <div className="lock" />
        </article>
        <div className="how-wires" aria-hidden="true">
          {processes.map((_, i) => (
            <span key={i} />
          ))}
        </div>
        <div className="how-procs">
          {processes.map((item, i) => (
            <article
              key={i}
              className="how-proc"
              data-rv
              style={{ ["--d" as string]: `${i * 80}ms` }}
            >
              <h3>{item.name}</h3>
              <p>
                <Rich text={item.text} />
              </p>
            </article>
          ))}
        </div>

        {/* Nastroje: len nazvy, bez log. */}
        <div className="how-tools" data-rv>
          <h3>{t.how.tools.title}</h3>
          <ul>
            {t.how.tools.groups.map((group, i) => (
              <li key={i}>
                <span className="how-tools-label">{group.label}</span>
                <span className="how-chips">
                  {group.items.map((name) => (
                    <b key={name}>{name}</b>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Co este nefunguje ma prerusovany ramcek: nie je hotove. */}
        <div className="how-todo" data-rv>
          <svg className="dash" preserveAspectRatio="none" aria-hidden="true">
            <rect width="100%" height="100%" />
          </svg>
          <h3>{unfinished.name}</h3>
          <p>
            <Rich text={unfinished.text} />
          </p>
        </div>

        <p className="how-credit">{t.how.credit}</p>
      </div>
    </section>
  );
}
