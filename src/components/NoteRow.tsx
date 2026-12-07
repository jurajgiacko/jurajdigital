"use client";

import Link from "next/link";
import { Note } from "@/types";
import { formatDate } from "@/data/notes";
import { useLanguage } from "./LanguageProvider";

export default function NoteRow({ note }: { note: Note }) {
  const { t } = useLanguage();

  return (
    <Link
      href={`/zapisnik/${note.slug}`}
      className="group grid sm:grid-cols-12 gap-x-10 gap-y-1 py-6 border-t border-line"
    >
      <span className="sm:col-span-3 text-ash tabular-nums">
        {formatDate(note.date)}
        {note.tag && <span className="ml-3">{t.notes.tags[note.tag]}</span>}
      </span>
      <span className="sm:col-span-9 text-xl sm:text-2xl font-semibold tracking-tight underline decoration-transparent decoration-2 underline-offset-8 group-hover:decoration-signal transition-colors">
        {note.title}
        {note.draft && <span className="pending-tag">{t.notes.draft}</span>}
      </span>
    </Link>
  );
}
