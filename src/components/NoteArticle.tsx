"use client";

import { useState } from "react";
import Link from "next/link";
import { Note } from "@/types";
import { formatDate } from "@/data/notes";
import { useLanguage } from "./LanguageProvider";

// Cast clanku. V koncepte bez textu ukaze, co sem ma prist.
function Part({ text, hint, draft }: { text?: string; hint: string; draft?: boolean }) {
  const { t } = useLanguage();
  if (text) return <p className="whitespace-pre-line">{text}</p>;
  if (!draft) return null;
  return (
    <p>
      <mark className="pending">
        {hint}
        <span className="pending-tag">{t.notes.missing}</span>
      </mark>
    </p>
  );
}

export default function NoteArticle({ note }: { note: Note }) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const h2 = "text-2xl sm:text-3xl font-semibold tracking-tight text-paper mt-14 mb-4";
  const show = (value?: unknown) => Boolean(value) || note.draft;

  const copyPrompt = async () => {
    await navigator.clipboard.writeText(note.prompt ?? "");
    setCopied(true);
  };

  return (
    <article className="pt-28 lg:pt-36 pb-24 lg:pb-32">
      <div className="max-w-3xl mx-auto px-6">
        <Link
          href="/zapisnik"
          className="text-ash underline decoration-line decoration-2 underline-offset-8 hover:decoration-signal transition-colors"
        >
          {t.notes.title}
        </Link>

        <h1 className="text-[clamp(1.9rem,7vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.03em] mt-8 mb-5">
          {note.title}
          {note.draft && <span className="pending-tag">{t.notes.draft}</span>}
        </h1>
        <p className="text-ash tabular-nums mb-12">
          {formatDate(note.date)}
          {note.tag && <span className="ml-3">{t.notes.tags[note.tag]}</span>}
        </p>

        <div className="text-lg sm:text-xl text-ash leading-relaxed">
          <Part text={note.intro} hint={t.notes.hints.intro} draft={note.draft} />

          {show(note.before) && <h2 className={h2}>{t.notes.before}</h2>}
          <Part text={note.before} hint={t.notes.hints.before} draft={note.draft} />

          {show(note.now) && <h2 className={h2}>{t.notes.now}</h2>}
          <Part text={note.now} hint={t.notes.hints.now} draft={note.draft} />

          {show(note.failed) && <h2 className={h2}>{t.notes.failed}</h2>}
          <Part text={note.failed} hint={t.notes.hints.failed} draft={note.draft} />

          {show(note.prompt) && <h2 className={h2}>{t.notes.prompt}</h2>}
          {note.prompt ? (
            <div className="border border-line">
              <pre className="p-5 text-base text-paper font-mono whitespace-pre-wrap">
                {note.prompt}
              </pre>
              <button
                onClick={copyPrompt}
                className="w-full border-t border-line px-5 py-3 text-base text-left font-medium text-paper hover:bg-coal transition-colors cursor-pointer"
              >
                {copied ? t.notes.copied : t.notes.copy}
              </button>
            </div>
          ) : (
            <Part hint={t.notes.hints.prompt} draft={note.draft} />
          )}

          {show(note.faq) && <h2 className={h2}>{t.notes.faq}</h2>}
          {note.faq ? (
            <dl>
              {note.faq.map((item) => (
                <div key={item.q} className="py-5 border-t border-line">
                  <dt className="font-semibold text-paper mb-1">{item.q}</dt>
                  <dd>{item.a}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <Part hint={t.notes.hints.faq} draft={note.draft} />
          )}
        </div>

        {/* Ramcek s ponukou pod kazdym clankom */}
        <aside className="mt-16 border-3 border-signal p-7 sm:p-9">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
            {t.notes.box.title}
          </h2>
          <p className="text-lg text-ash leading-relaxed mb-7">{t.notes.box.text}</p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-x-8 gap-y-4">
            <Link
              href="/#kontakt"
              className="inline-flex justify-center px-7 py-4 bg-signal text-ink font-semibold hover:bg-paper transition-colors"
            >
              {t.notes.box.cta_session}
            </Link>
            <Link
              href="/#ako-to-bezi"
              className="inline-flex justify-center py-2 font-medium underline decoration-line decoration-2 underline-offset-8 hover:decoration-signal transition-colors"
            >
              {t.notes.box.cta_how}
            </Link>
          </div>
        </aside>
      </div>
    </article>
  );
}
