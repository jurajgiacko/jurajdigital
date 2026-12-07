"use client";

import { useEffect } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import HowWeRun from "@/components/HowWeRun";
import Offer from "@/components/Offer";
import Talks from "@/components/Talks";
import NotesTeaser from "@/components/NotesTeaser";
import About from "@/components/About";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const { t } = useLanguage();

  useEffect(() => {
    document.title = t.meta.title;
  }, [t]);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <HowWeRun />
        <Offer />
        <Talks />
        <NotesTeaser />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
