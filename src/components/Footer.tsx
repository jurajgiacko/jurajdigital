"use client";

import { useLanguage } from "./LanguageProvider";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="foot">
      <div className="site-wrap foot-in">
        <p>&copy; {new Date().getFullYear()} Juraj Giacko</p>
        <p>{t.footer.built_with}</p>
      </div>
    </footer>
  );
}
