"use client";

import Link from "next/link";
import { visibleNotes } from "@/data/notes";
import { useLanguage } from "./LanguageProvider";
import NoteRow from "./NoteRow";

// Blok na domovskej stranke: 3 najnovsie zapisky. Bez zapiskov sa neukaze.
export default function NotesTeaser() {
  const { t } = useLanguage();

  if (!visibleNotes.length) return null;

  return (
    <section id="zapisnik" className="py-24 lg:py-32 border-t border-line">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em]">
            {t.notes.teaser_title}
          </h2>
          <Link
            href="/zapisnik"
            className="font-medium underline decoration-line decoration-2 underline-offset-8 hover:decoration-signal transition-colors"
          >
            {t.notes.all}
          </Link>
        </div>
        <div className="border-b border-line">
          {visibleNotes.slice(0, 3).map((note) => (
            <NoteRow key={note.slug} note={note} />
          ))}
        </div>
      </div>
    </section>
  );
}
