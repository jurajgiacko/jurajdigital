import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { visibleNotes } from "@/data/notes";
import Nav from "@/components/Nav";
import NoteArticle from "@/components/NoteArticle";
import Footer from "@/components/Footer";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return visibleNotes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const note = visibleNotes.find((n) => n.slug === slug);
  if (!note) return {};

  return {
    title: `${note.title} | Juraj Giacko`,
    description: note.intro,
    alternates: { canonical: `https://juraj.digital/zapisnik/${note.slug}` },
    robots: note.draft ? { index: false } : undefined,
  };
}

export default async function Zapisok({ params }: Props) {
  const { slug } = await params;
  const note = visibleNotes.find((n) => n.slug === slug);
  if (!note) notFound();

  return (
    <>
      <Nav />
      <main>
        <NoteArticle note={note} />
      </main>
      <Footer />
    </>
  );
}
