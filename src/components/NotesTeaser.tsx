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
    <section id="zapisnik" className="notes">
      <div className="site-wrap">
        <div className="notes-head">
          <h2 className="h2">{t.notes.teaser_title}</h2>
          <Link href="/zapisnik" className="ulink">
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
