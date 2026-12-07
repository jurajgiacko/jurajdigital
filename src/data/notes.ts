import type { Note } from "@/types";

// Zapisnik AI-first firmy. Stavba clanku: uvod (intro), predtym a teraz (before, now), co nefungovalo (failed),
// jeden prompt (prompt), 3 otazky (faq). Ramcek s ponukou sa pridava sam.
// draft: true = koncept. Vidno ho len lokalne (npm run dev). Na produkcii sa Zapisnik ukaze az s prvym
// clankom bez draft.
//
// Prvych 7 tem je z LinkedIn postov, texty clankov este nie su napisane.
export const notes: Note[] = [
  { slug: "meet-my-team", title: "Meet my team", date: "2026-12-07", draft: true },
  { slug: "certifikat-73-100", title: "Certifikát: zo 73 na 100", date: "2026-12-03", draft: true },
  { slug: "roast-od-clauda", title: "Roast od Clauda", date: "2026-11-25", draft: true },
  { slug: "audit-harnessu", title: "Audit harnessu", date: "2026-10-29", draft: true },
  { slug: "human-in-the-loop", title: "Human in the Loop", date: "2026-10-05", draft: true },
  { slug: "email-v-md", title: "E-mail v .md", date: "2026-02-13", draft: true },
  { slug: "pact-second-brain", title: "PACT second brain", date: "2026-02-12", draft: true },
];

export const visibleNotes = notes
  .filter((n) => !n.draft || process.env.NODE_ENV !== "production")
  .sort((a, b) => b.date.localeCompare(a.date));

export const formatDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d}. ${m}. ${y}`;
};
