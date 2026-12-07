import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { visibleNotes } from "@/data/notes";
import { translations } from "@/data/translations";
import Nav from "@/components/Nav";
import NotesIndex from "@/components/NotesIndex";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: `${translations.sk.notes.title} | Juraj Giacko`,
  description: translations.sk.notes.sub,
  alternates: { canonical: "https://juraj.digital/zapisnik" },
};

export default function Zapisnik() {
  if (!visibleNotes.length) notFound();

  return (
    <>
      <Nav />
      <main>
        <NotesIndex />
      </main>
      <Footer />
    </>
  );
}
