This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Poznamky k webu (12/2026)

- Texty SK a EN su v `src/data/translations.ts`. Text v `[[...]]` sa vykresli s ramcekom „na potvrdenie“: pred pushom
  musi byt kazdy taky text potvrdeny (zatvorky prec) alebo vyhodeny, inak je ramcek vidiet aj na zivom webe.
- Kontakt je od 7. 12. 2026 len e-mail a LinkedIn, formular je odlozeny na v2 (`FORM_ENABLED` v
  `src/components/Contact.tsx`). Co plati, ked sa zapne:
- Kontaktny formular posiela na `/api/contact`, ten preposle dopyt ako JSON na adresu v premennej
  `CONTACT_WEBHOOK_URL`. Bez nej formular v produkcii hlasi chybu, lokalne dopyt len vypise do konzoly.
  Dopyty na e-mail (rozhodnutie 7. 12. 2026): zalozit formular v sluzbe, ktora prijima JSON a preposiela ho mailom
  (napr. Formspree), jeho adresu vlozit vo Verceli do Settings → Environment Variables ako `CONTACT_WEBHOOK_URL`
  pre Production a znova nasadit. Potom poslat skusobny dopyt zo ziveho webu.
- Zapisnik: clanky su v `src/data/notes.ts`. Clanok s `draft: true` je vidiet len lokalne. Kym nie je zverejneny
  ani jeden clanok, v produkcii sa neukaze polozka menu, blok na domovskej stranke ani `/zapisnik`.
- Obrazok pre zdielanie je `public/og-image.png` (1200 × 630).
