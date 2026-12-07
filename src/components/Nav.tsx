"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "./LanguageProvider";
import { visibleNotes } from "@/data/notes";
import Arrow from "./Arrow";

export default function Nav() {
  const { language, t, toggleLanguage } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Open menu covers the page: the page behind it does not scroll, Escape closes it.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const navLinks = [
    { href: "/#ako-to-bezi", label: t.nav.how },
    { href: "/#ponuka", label: t.nav.offer },
    { href: "/#prednasky", label: t.nav.talks },
    ...(visibleNotes.length ? [{ href: "/zapisnik", label: t.nav.notes }] : []),
    { href: "/#o-mne", label: t.nav.about },
  ];
  const close = () => setMobileOpen(false);

  return (
    <>
      <header
        className={`nav${scrolled || mobileOpen ? " is-solid" : ""}${mobileOpen ? " is-open" : ""}`}
      >
        <div className="site-wrap nav-in">
          <Link href="/" className="nav-logo" onClick={close}>
            juraj<span>.digital</span>
          </Link>

          <nav className="nav-links">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="nav-link">
                {link.label}
              </Link>
            ))}

            <button
              onClick={toggleLanguage}
              className="nav-lang"
              aria-label={language === "sk" ? "Switch to English" : "Prepnúť do slovenčiny"}
            >
              <span className={language === "sk" ? "on" : undefined}>SK</span>
              <span className={language === "en" ? "on" : undefined}>EN</span>
            </button>

            <Link href="/#kontakt" className="nav-cta">
              {t.nav.contact}
              <Arrow />
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="nav-burger"
              aria-label="Menu"
              aria-expanded={mobileOpen}
            >
              <i />
              <i />
            </button>
          </nav>
        </div>
      </header>

      {mobileOpen && (
        <div className="nav-menu">
          <div>
            {navLinks.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                className="nav-menu-link"
                style={{ ["--i" as string]: i }}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Link href="/#kontakt" onClick={close} className="btn">
            <span>{t.nav.contact}</span>
            <i>
              <Arrow />
            </i>
          </Link>
        </div>
      )}
    </>
  );
}
