export type Language = "sk" | "en";

export type NoteTag = "podpora" | "marketing" | "obchod" | "financie" | "team";

export interface Note {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  tag?: NoteTag;
  draft?: boolean; // koncept: vidno ho len lokalne (next dev), na produkcii nie
  intro?: string; // 2-3 vety: co sa stalo a jedno cislo
  before?: string;
  now?: string;
  failed?: string;
  prompt?: string;
  faq?: { q: string; a: string }[];
}

export interface Translations {
  meta: { title: string; description: string };
  pending: string;
  nav: {
    how: string;
    offer: string;
    talks: string;
    notes: string;
    about: string;
    contact: string;
  };
  hero: {
    name: string;
    headline: string[];
    sub: string;
    cta_offer: string;
    cta_how: string;
    tag_person: string;
    tag_agents: string;
  };
  proof: {
    value: string;
    label: string;
    note?: string;
    link?: { text: string; href: string };
  }[];
  problem: {
    headline: string[];
    text: string;
    question: string;
    cert: { tag: string; level: string; score: string; meta: string; verify: string; href: string };
  };
  how: {
    title: string;
    items: { name: string; text: string }[];
    tools: { title: string; groups: { label: string; items: string[] }[] };
    credit: string;
  };
  offer: {
    title: string;
    intro: string;
    items: { name: string; text: string; price?: string; price_note?: string }[];
    capacity: string;
    cta: string;
  };
  fit: {
    title: string;
    yes_title: string;
    yes: string[];
    no_title: string;
    no: string[];
  };
  talks: {
    title: string;
    items: { name: string; text: string }[];
    last: string;
    cta: string;
  };
  notes: {
    title: string;
    sub: string;
    teaser_title: string;
    all: string;
    tags: Record<NoteTag, string>;
    draft: string;
    missing: string;
    before: string;
    now: string;
    failed: string;
    prompt: string;
    faq: string;
    copy: string;
    copied: string;
    hints: { intro: string; before: string; now: string; failed: string; prompt: string; faq: string };
    box: { title: string; text: string; cta_session: string; cta_how: string };
  };
  about: { title: string; text: string; tag: string };
  faq: { title: string; items: { q: string; a: string }[] };
  contact: {
    title: string;
    reply: string;
    name: string;
    company: string;
    email: string;
    team: string;
    interest: string;
    interests: string[];
    message: string;
    send: string;
    sending: string;
    sent: string;
    error: string;
    privacy: string;
  };
  footer: { built_with: string };
}
