import type { Metadata } from "next";
import { Mona_Sans, Geist_Mono } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import { translations } from "@/data/translations";
import "./globals.css";

// Mona Sans with the width axis: wide and heavy for headlines, normal width for body text.
const display = Mona_Sans({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
});

const { title, description } = translations.sk.meta;

export const metadata: Metadata = {
  metadataBase: new URL("https://juraj.digital"),
  title,
  description,
  keywords: [
    "Juraj Giacko",
    "VITAR Sport",
    "ENERVIT",
    "CEO",
    "AI-first firma",
    "AI agenti",
    "firemná pamäť",
    "e-commerce",
    "digital transformation",
    "workshop",
    "prednášky",
  ],
  authors: [{ name: "Juraj Giacko", url: "https://juraj.digital" }],
  creator: "Juraj Giacko",
  alternates: {
    canonical: "https://juraj.digital",
  },
  openGraph: {
    title,
    description,
    url: "https://juraj.digital",
    siteName: "Juraj Giacko",
    locale: "sk_SK",
    alternateLocale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Juraj Giacko: 6 ľudí. 20 AI agentov. Jedna firemná pamäť.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Add Google Search Console verification when available
    // google: "verification-token",
  },
};

// JSON-LD Structured Data
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: "https://juraj.digital",
  mainEntity: {
    "@type": "Person",
    name: "Juraj Giacko",
    url: "https://juraj.digital",
    jobTitle: "CEO",
    worksFor: {
      "@type": "Organization",
      name: "VITAR Sport",
    },
    knowsAbout: [
      "E-commerce",
      "AI",
      "AI Agents",
      "Digital Transformation",
      "Team Management",
    ],
    sameAs: ["https://www.linkedin.com/in/jurajgiacko/"],
    image: "https://juraj.digital/images/juraj-giacko.png",
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="sk"
      className={`scroll-smooth ${display.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Marks that JS runs before the first paint, so scroll reveals start hidden without a flash. */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
