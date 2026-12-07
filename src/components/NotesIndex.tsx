"use client";

import { useState } from "react";
import { NoteTag } from "@/types";
import { visibleNotes } from "@/data/notes";
import { useLanguage } from "./LanguageProvider";
import NoteRow from "./NoteRow";

export default function NotesIndex() {
  const { t } = useLanguage();
  const [active, setActive] = useState<NoteTag | null>(null);

  const tags = Object.keys(t.notes.tags) as NoteTag[];
  const shown = active
    ? visibleNotes.filter((n) => n.tag === active)
    : visibleNotes;

  return (
    <section className="pt-28 lg:pt-36 pb-24 lg:pb-32">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-[clamp(1.9rem,8.4vw,4rem)] font-bold leading-[1.04] tracking-[-0.03em] mb-6">
          {t.notes.title}
        </h1>
        <p className="text-lg sm:text-xl text-ash leading-relaxed max-w-[38rem] mb-12">
          {t.notes.sub}
        </p>

        {/* Stitky podla casti firmy. Stitok bez zapisku sa neda zvolit. */}
        <div className="flex flex-wrap gap-3 mb-12">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActive(active === tag ? null : tag)}
              disabled={!visibleNotes.some((n) => n.tag === tag)}
              aria-pressed={active === tag}
              className={`border px-5 py-2.5 transition-colors cursor-pointer disabled:cursor-default disabled:opacity-40 ${
                active === tag
                  ? "bg-signal border-signal text-ink"
                  : "border-line enabled:hover:border-ash"
              }`}
            >
              {t.notes.tags[tag]}
            </button>
          ))}
        </div>

        <div className="border-b border-line">
          {shown.map((note) => (
            <NoteRow key={note.slug} note={note} />
          ))}
        </div>
      </div>
    </section>
  );
}
