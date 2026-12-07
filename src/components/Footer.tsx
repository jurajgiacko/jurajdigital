"use client";

import { useLanguage } from "./LanguageProvider";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="py-8 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-ash">
          &copy; {new Date().getFullYear()} Juraj Giacko
        </p>
        <p className="text-sm text-ash">{t.footer.built_with}</p>
      </div>
    </footer>
  );
}
