import type { Translations } from "@/types";

// Texty: JG2026/Projects/personal-brand/PROFILE-UPDATES-2026-12.md, cast B.
// [[...]] = veta caka na Jurajovo potvrdenie. Na webe sa ukaze so zltym oznacenim (components/Rich.tsx).
// Po rozhodnuti zatvorky zmaz (veta ostava) alebo zmaz celu vetu.

// Nastroje, s ktorymi firma pracuje. Nazvy su rovnake v oboch jazykoch, prekladaju sa len skupiny.
const TOOLS = [
  ["Claude Code", "Codex"],
  ["Git", "Markdown"],
  ["Slack", "Trello", "Google Workspace", "Plaud"],
  ["Shopify", "Ecomail", "Ahrefs", "Canva", "Higgsfield", "ElevenLabs"],
  ["Next.js", "Vercel", "Neon"],
];
const tools = (title: string, labels: string[]) => ({
  title,
  groups: labels.map((label, n) => ({ label, items: TOOLS[n] })),
});

const CERT_URL =
  "https://sp.aimee.coach/certificate/3e3ed54df1a6bf92e92f?locale=cs&orientation=portrait";

const sk: Translations = {
  meta: {
    title: "Juraj Giacko | AI-first firma v praxi",
    description:
      "6 ľudí, 20 AI agentov, jedna firemná pamäť. CEO VITAR Sport ukazuje značkám, distribútorom a e-shopom, ako dostať AI z rúk šéfa do teamu.",
  },
  pending: "na potvrdenie",
  nav: {
    how: "Ako to beží u nás",
    offer: "Ponuka",
    talks: "Prednášky",
    notes: "Zápisník",
    about: "O mne",
    contact: "Kontakt",
  },
  hero: {
    name: "Juraj Giacko",
    headline: ["6 ľudí.", "20 AI agentov.", "Jedna firemná pamäť."],
    sub: "Som CEO VITAR Sport. AI-first firmu som postavil u nás a ukážem vám, ako ju postaviť u vás. S vlastnými číslami, aj s tým, čo nefunguje.",
    cta_offer: "Pozrieť ponuku",
    cta_how: "Ako to beží u nás",
    tag_person: "1 zo 6 ľudí 0.99",
    tag_agents: "20 ai agentov: pri práci",
  },
  proof: [
    {
      value: "100/100",
      label: "Test AI zručností Aibility, úroveň L3 Transformer, top 1 %",
      link: {
        text: "Certified SP™ L3 Transformer · Aibility · ID 4D5DA77B",
        href: CERT_URL,
      },
    },
    {
      value: "41 % → 67 %",
      label: "ENERVIT v odpovediach ChatGPT a Google AI za 10 týždňov",
      note: "V koľkých odpovediach, kde AI menuje nejakú značku, je ENERVIT. Rovnakých 30 otázok v ChatGPT a Google AI každý týždeň. Štart 30. 9. 2026 (dva behy spolu), stav k 7. 12. 2026.",
    },
    {
      value: "6 + 20",
      label: "Ľudia a AI agenti vo VITAR Sport",
    },
    {
      value: "16 rokov",
      label: "E-commerce a manažment: EXIsport, GymBeam, Alza, REDA",
    },
  ],
  problem: {
    headline: ["Nástrojov máte dosť.", "Fungujú len vtedy, keď ich spúšťate vy."],
    text: "Presne toto mi v októbri napísal report z testu AI zručností. Nástrojov som mal desiatky a team ich skoro nepoužíval. Odvtedy sa nezmenilo to, čo viem ja. Zmenilo sa, čo zvládne team bezo mňa.",
    question: "Čo vo vašej firme viete spustiť len vy?",
    cert: {
      tag: "certifikát: l3 transformer 1.00",
      level: "L3 Transformer",
      score: "100/100 · top 1 %",
      meta: "Certified SP™ · Aibility · ID 4D5DA77B · 12/2026",
      verify: "Overiť certifikát",
      href: CERT_URL,
    },
  },
  how: {
    title: "Ako to beží u nás",
    items: [
      {
        name: "Firemná pamäť",
        text: "Jedno miesto, kde je všetko, čo firma vie. Pracujú z neho ľudia aj agenti.",
      },
      {
        name: "Zákaznícka podpora",
        text: "Agent pripraví odpoveď, človek ju skontroluje a pošle.",
      },
      {
        name: "Marketing",
        text: "Reklamné vizuály, newslettre a texty pripravujú naše vlastné nástroje. Človek schvaľuje.",
      },
      {
        name: "Obchod",
        text: "Vlastné CRM a prehľad predaja, ktoré sme si postavili sami.",
      },
      {
        name: "Viditeľnosť v AI",
        text: "Každý týždeň meriame, ktoré značky spomína ChatGPT a Google. K 7. 12. 2026 je ENERVIT v 67 % odpovedí, kde padne nejaká značka. Na konci septembra to bolo 41 %.",
      },
      {
        name: "Čo ešte nefunguje",
        text: "Hotové to nie je.",
      },
    ],
    tools: tools("S čím pracujeme", ["agenti", "firemná pamäť", "team", "e-shop a marketing", "vlastné nástroje"]),
    credit: "Firemnú pamäť staviame na frameworku PACT od Filipa Dřímalku.",
  },
  offer: {
    title: "Ponuka",
    intro: "Učím len to, čo u nás naozaj beží.",
    items: [
      {
        name: "AI-first session pre CEO",
        text: "90 minút online a plán na jednu stranu do 3 dní. Vopred vyplníte krátky test „Bezo mňa“.",
      },
      {
        name: "Workshop pre vedenie",
        text: "Pol dňa alebo celý deň, do 12 ľudí. Ukážem, ako beží naša firma, s teamom si spravíte test „Bezo mňa“ a vyberieme 3 procesy, ktoré prestaviate ako prvé. Odchádzate s plánom na 30 dní, po celom dni aj s prvou verziou firemnej pamäte.",
      },
      {
        name: "Sprint „Firemný 2nd brain“",
        text: "Jeden team do 10 ľudí, 6 týždňov, pevný rozsah. Deň u vás, firemná pamäť, 3 procesy s agentmi, 4 týždenné kontroly, meranie pred a po.",
      },
      {
        name: "Prednáška",
        text: "30 až 45 minút a otázky. Pre konferencie a firemné akcie, slovensky alebo anglicky.",
      },
    ],
    capacity:
      "Popri vedení firmy beriem 2 firmy mesačne.",
    cta: "Napíšte, čo riešite",
  },
  fit: {
    title: "Pre koho",
    yes_title: "Sedí to, ak",
    yes: [
      "ste značka, distribútor alebo e-shop s teamom 10 až 100 ľudí,",
      "AI nástroje už platíte, ale firma beží po starom,",
      "chcete vidieť, ako to funguje v reálnej firme, nie na slidoch.",
    ],
    no_title: "Nesedí to, ak",
    no: [
      "hľadáte školenie promptov pre 200 ľudí,",
      "chcete stratégiu na 80 strán,",
      "predávate športovú výživu alebo kompresné oblečenie. Tam som konkurencia.",
    ],
  },
  talks: {
    title: "Prednášky",
    items: [
      {
        name: "6 ľudí, 20 agentov: ako naozaj beží AI-first firma",
        text: "Deň firmy, kde časť práce robia agenti. Čo funguje, čo nie a koľko to stojí.",
      },
      {
        name: "Z Buildera Transformerom: ako dostať AI z rúk šéfa do teamu",
        text: "Čo som prestal robiť sám a čo dnes team zvládne bezo mňa.",
      },
      {
        name: "Ako malá značka vyhráva v odpovediach AI",
        text: "ENERVIT zo 41 % na 67 % odpovedí so značkami. Čo sme spravili a čo meriame každý týždeň.",
      },
    ],
    last: "Naposledy: RAUL InspiR!ace, máj 2026, 60 minút.",
    cta: "Pozvať na akciu",
  },
  notes: {
    title: "Zápisník AI-first firmy",
    sub: "Čo u nás beží, čo nie a čo si z toho môžete zobrať.",
    teaser_title: "Zo zápisníka",
    all: "Všetky zápisky →",
    tags: {
      podpora: "Podpora",
      marketing: "Marketing",
      obchod: "Obchod",
      financie: "Financie",
      team: "Team",
    },
    draft: "koncept",
    missing: "chýba",
    before: "Ako to bolo predtým",
    now: "Ako to beží teraz",
    failed: "Čo nefungovalo",
    prompt: "Prompt na skopírovanie",
    faq: "Časté otázky",
    copy: "Skopírovať",
    copied: "Skopírované",
    hints: {
      intro: "Úvod na 2–3 vety: čo sa stalo a jedno číslo.",
      before: "Ako to bolo predtým.",
      now: "Ako to beží teraz.",
      failed: "Čo nefungovalo.",
      prompt: "Jeden prompt na skopírovanie.",
      faq: "3 otázky a odpovede.",
    },
    box: {
      title: "Chcete to isté u vás?",
      text: "Sadneme si na 90 minút nad tým, čo riešite. Do 3 dní máte plán na jednu stranu.",
      cta_session: "Dohodnúť session",
      cta_how: "Ako to beží u nás",
    },
  },
  about: {
    title: "O mne",
    text: "Volám sa Juraj Giacko. 16 rokov robím e-commerce a manažment: EXIsport, GymBeam, Alza, REDA. Od roku 2025 vediem VITAR Sport, distribútora značiek ENERVIT a ROYAL BAY. Všetko, čo učím, najprv skúšam na sebe a na vlastnej firme. Mimo práce ma nájdete na gravel bicykli.",
    tag: "ceo: na bicykli 0.97",
  },
  faq: {
    title: "Otázky",
    items: [
      {
        q: "Čo s našimi dátami?",
        a: "Ostávajú u vás. Pracujeme vo vašich účtoch a nástrojoch, nič si neodnášam.",
      },
      {
        q: "Vediete firmu. Nie je to konflikt záujmov?",
        a: "Priamym konkurentom značiek, ktoré distribuujem, neradím. Poradenstvo nikdy nespájam s obchodnými podmienkami.",
      },
      {
        q: "Aké nástroje používate?",
        a: "Claude, Slack, git a vlastné nástroje. Postup funguje aj s tým, čo už máte.",
      },
      {
        q: "Kedy máte čas?",
        a: "Beriem 2 firmy mesačne.",
      },
      {
        q: "Robíte aj po anglicky?",
        a: "Áno.",
      },
    ],
  },
  contact: {
    title: "Napíšte, čo riešite.",
    reply: "Odpoviem do 2 pracovných dní.",
    name: "Meno",
    company: "Firma",
    email: "E-mail",
    team: "Veľkosť teamu",
    interest: "O čo máte záujem",
    interests: ["Session", "Workshop", "Sprint", "Prednáška"],
    message: "Čo riešite",
    send: "Poslať",
    sending: "Posielam",
    sent: "Ďakujem. Ozvem sa do 2 pracovných dní.",
    error: "Správa neodišla. Skúste to znova alebo mi napíšte na LinkedIne.",
    privacy: "Údaje z formulára použijem len na odpoveď na váš dopyt.",
  },
  footer: {
    built_with: "Postavené s Claude Code + Next.js",
  },
};

const en: Translations = {
  meta: {
    title: "Juraj Giacko | An AI-first company in practice",
    description:
      "6 people, 20 AI agents, one company brain. VITAR Sport's CEO shows brands, distributors and online stores how to move AI from the boss's hands to the team.",
  },
  pending: "to be confirmed",
  nav: {
    how: "How we work",
    offer: "Services",
    talks: "Talks",
    notes: "Notes",
    about: "About",
    contact: "Contact",
  },
  hero: {
    name: "Juraj Giacko",
    headline: ["6 people.", "20 AI agents.", "One company brain."],
    sub: "I'm the CEO of VITAR Sport. I made my own company AI-first and I'll show you how to do it in yours. With our own numbers, including what doesn't work.",
    cta_offer: "See what I offer",
    cta_how: "How we work",
    tag_person: "1 of 6 people 0.99",
    tag_agents: "20 ai agents: at work",
  },
  proof: [
    {
      value: "100/100",
      label: "Aibility AI skills test, L3 Transformer, top 1%",
      link: {
        text: "Certified SP™ L3 Transformer · Aibility · ID 4D5DA77B",
        href: CERT_URL,
      },
    },
    {
      value: "41% → 67%",
      label: "ENERVIT in ChatGPT and Google AI answers, over 10 weeks",
      note: "Of the answers where the AI names any brand, the share that mention ENERVIT. The same 30 questions in ChatGPT and Google AI every week. Baseline: September 30, 2026 (two runs combined). Status as of December 7, 2026.",
    },
    {
      value: "6 + 20",
      label: "People and AI agents at VITAR Sport",
    },
    {
      value: "16 years",
      label: "E-commerce and management: EXIsport, GymBeam, Alza, REDA",
    },
  ],
  problem: {
    headline: ["You have plenty of AI tools.", "They only work when you're the one running them."],
    text: "That is exactly what my AI skills test report told me in October. I had dozens of tools and the team barely used them. What has changed since is not what I can do. It is what the team can do without me.",
    question: "What in your company can only you run?",
    cert: {
      tag: "certificate: l3 transformer 1.00",
      level: "L3 Transformer",
      score: "100/100 · top 1%",
      meta: "Certified SP™ · Aibility · ID 4D5DA77B · 12/2026",
      verify: "Verify the certificate",
      href: CERT_URL,
    },
  },
  how: {
    title: "How we work",
    items: [
      {
        name: "Company brain",
        text: "One place that holds everything the company knows. People and agents both work from it.",
      },
      {
        name: "Customer support",
        text: "An agent drafts the reply, a person checks it and sends it.",
      },
      {
        name: "Marketing",
        text: "Our own tools prepare ad creatives, newsletters and copy. A person approves.",
      },
      {
        name: "Sales",
        text: "A CRM and a sales overview we built ourselves.",
      },
      {
        name: "AI visibility",
        text: "Every week we measure which brands ChatGPT and Google mention. As of December 7, 2026, ENERVIT is in 67% of the answers that name any brand. At the end of September it was 41%.",
      },
      {
        name: "What doesn't work yet",
        text: "It isn't finished.",
      },
    ],
    tools: tools("What we work with", ["agents", "company brain", "team", "e-commerce and marketing", "our own tools"]),
    credit: "Our company brain builds on the PACT framework by Filip Dřímalka.",
  },
  offer: {
    title: "Services",
    intro: "I only teach what actually runs in our company.",
    items: [
      {
        name: "AI-first session for CEOs",
        text: "90 minutes online and a one-page plan within 3 days. Before the session you take a short test called “Without me”.",
      },
      {
        name: "Leadership workshop",
        text: "Half day or full day, up to 12 people. I show you how our company runs, your team takes the “Without me” test and we pick the 3 processes you will rebuild first. You leave with a 30-day plan and, after a full day, a first version of your company brain.",
      },
      {
        name: "Company second brain sprint",
        text: "One team of up to 10 people, 6 weeks, fixed scope. A day on site, a company brain, 3 processes with agents, 4 weekly check-ins, measurement before and after.",
      },
      {
        name: "Talk",
        text: "30 to 45 minutes plus questions. For conferences and company events, in Slovak or English.",
      },
    ],
    capacity:
      "Alongside running VITAR Sport, I take on 2 companies a month.",
    cta: "Tell me what you're working on",
  },
  fit: {
    title: "Who it's for",
    yes_title: "It's a fit if",
    yes: [
      "you are a brand, distributor or online store with a team of 10 to 100 people,",
      "you already pay for AI tools but the company runs the old way,",
      "you want to see how it works in a real company, not on slides.",
    ],
    no_title: "It's not a fit if",
    no: [
      "you are looking for prompt training for 200 people,",
      "you want an 80-page strategy,",
      "you sell sports nutrition or compression wear. That makes us competitors.",
    ],
  },
  talks: {
    title: "Talks",
    items: [
      {
        name: "6 people, 20 agents: how an AI-first company actually runs",
        text: "A day in a company where agents do part of the work. What works, what doesn't and what it costs.",
      },
      {
        name: "From Builder to Transformer: how to get AI out of the boss's hands and into the team's",
        text: "What I stopped doing myself and what the team now handles without me.",
      },
      {
        name: "How a small brand wins in AI answers",
        text: "ENERVIT from 41% to 67% of answers that name a brand. What we did and what we measure every week.",
      },
    ],
    last: "Most recently: RAUL InspiR!ace, May 2026, 60 minutes.",
    cta: "Invite me to your event",
  },
  notes: {
    title: "Notes from an AI-first company",
    sub: "What runs in our company, what doesn't and what you can take from it.",
    teaser_title: "From the notes",
    all: "All notes →",
    tags: {
      podpora: "Support",
      marketing: "Marketing",
      obchod: "Sales",
      financie: "Finance",
      team: "Team",
    },
    draft: "draft",
    missing: "missing",
    before: "How it was before",
    now: "How it runs now",
    failed: "What didn't work",
    prompt: "Prompt to copy",
    faq: "Frequently asked questions",
    copy: "Copy",
    copied: "Copied",
    hints: {
      intro: "Intro in 2–3 sentences: what happened and one number.",
      before: "How it was before.",
      now: "How it runs now.",
      failed: "What didn't work.",
      prompt: "One prompt to copy.",
      faq: "3 questions and answers.",
    },
    box: {
      title: "Want the same in your company?",
      text: "We spend 90 minutes on what you're working on. Within 3 days you get a one-page plan.",
      cta_session: "Book a session",
      cta_how: "How we work",
    },
  },
  about: {
    title: "About",
    text: "My name is Juraj Giacko. I have worked in e-commerce and management for 16 years: EXIsport, GymBeam, Alza, REDA. Since 2025 I have led VITAR Sport, a distributor of the ENERVIT and ROYAL BAY brands. Everything I teach, I test first on myself and on my own company. Off the clock you'll find me on a gravel bike.",
    tag: "ceo: out riding 0.97",
  },
  faq: {
    title: "Questions",
    items: [
      {
        q: "What happens to our data?",
        a: "It stays with you. We work in your accounts and tools, and I take nothing with me.",
      },
      {
        q: "You run a company. Isn't that a conflict of interest?",
        a: "I don't advise direct competitors of the brands I distribute. I keep advisory work separate from any commercial terms between our companies.",
      },
      {
        q: "What tools do you use?",
        a: "Claude, Slack, Git and our own tools. The approach also works with what you already have.",
      },
      {
        q: "When are you available?",
        a: "I take on 2 companies a month.",
      },
      {
        q: "Do you also work in English?",
        a: "Yes.",
      },
    ],
  },
  contact: {
    title: "Tell me what you're working on.",
    reply: "I reply within 2 business days.",
    name: "Name",
    company: "Company",
    email: "Email",
    team: "Team size",
    interest: "What you're interested in",
    interests: ["Session", "Workshop", "Sprint", "Talk"],
    message: "What you're working on",
    send: "Send",
    sending: "Sending",
    sent: "Thank you. I'll get back to you within 2 business days.",
    error: "The message was not sent. Try again or message me on LinkedIn.",
    privacy: "I'll use the details from this form only to reply to your message.",
  },
  footer: {
    built_with: "Built with Claude Code + Next.js",
  },
};

// Slovenska sadzba: jednopismenova predlozka neostava na konci riadku, cislo sa neodtrhne od jednotky.
const nbsp = (s: string) =>
  s
    .replace(/(?<=^|[\s(„[])([aikosuvzAIKOSUVZ]) /g, "$1\u00a0")
    .replace(/(\d) (?=\d{3}(?!\d)|%|\p{L})/gu, "$1\u00a0")
    .replace(/(\d\.) (?=\d)/g, "$1\u00a0");

// "e-commerce", "e-shop" a "AI-first" sa nelamu za spojovnikom (oba jazyky).
const glue = (s: string) => s.replace(/\b([eE]|AI)-(?=\p{L})/gu, "$1-\u2060");

function typeset<T>(value: T, fn: (s: string) => string): T {
  if (typeof value === "string") return fn(value) as T;
  if (Array.isArray(value)) return value.map((v) => typeset(v, fn)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [
        k,
        k === "href" || k === "meta" ? v : typeset(v, fn),
      ])
    ) as T;
  }
  return value;
}

export const translations: Record<"sk" | "en", Translations> = {
  sk: typeset(sk, (s) => glue(nbsp(s))),
  en: typeset(en, glue),
};
