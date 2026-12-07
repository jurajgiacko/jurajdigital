"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "./LanguageProvider";
import { visibleNotes } from "@/data/notes";

export default function Nav() {
  const { language, t, toggleLanguage } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/#ako-to-bezi", label: t.nav.how },
    { href: "/#ponuka", label: t.nav.offer },
    { href: "/#prednasky", label: t.nav.talks },
    ...(visibleNotes.length ? [{ href: "/zapisnik", label: t.nav.notes }] : []),
    { href: "/#o-mne", label: t.nav.about },
    { href: "/#kontakt", label: t.nav.contact },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? "bg-ink/90 backdrop-blur-xl border-b border-line"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo / Name */}
        <Link
          href="/"
          className="font-bold text-lg tracking-tight text-paper"
          onClick={() => setMobileOpen(false)}
        >
          juraj<span className="text-ash">.digital</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-ash hover:text-paper transition-colors"
            >
              {link.label}
            </Link>
          ))}

          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="text-xs font-semibold text-ash hover:text-paper transition-colors border border-line px-3 py-1.5 hover:border-ash cursor-pointer"
          >
            {language === "sk" ? "EN" : "SK"}
          </button>
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            onClick={toggleLanguage}
            className="text-xs font-semibold text-ash border border-line px-2.5 py-1.5"
          >
            {language === "sk" ? "EN" : "SK"}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="w-11 h-11 flex flex-col items-center justify-center gap-1.5"
            aria-label="Menu"
            aria-expanded={mobileOpen}
          >
            <span
              className={`w-5 h-0.5 bg-paper transition-transform duration-300 ${
                mobileOpen ? "rotate-45 translate-y-1" : ""
              }`}
            />
            <span
              className={`w-5 h-0.5 bg-paper transition-transform duration-300 ${
                mobileOpen ? "-rotate-45 -translate-y-1" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-line">
          <div className="px-6 py-2 flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-base text-paper py-3.5 border-b border-line last:border-0"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
