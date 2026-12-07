"use client";

import { useLanguage } from "./LanguageProvider";

// Text s castou v [[...]] = veta, ktora caka na Jurajovo potvrdenie. Ukaze sa so zltym oznacenim.
export default function Rich({ text }: { text: string }) {
  const { t } = useLanguage();
  return (
    <>
      {text.split(/\[\[(.+?)\]\]/).map((part, i) =>
        i % 2 ? (
          <mark key={i} className="pending">
            {part}
            <span className="pending-tag">{t.pending}</span>
          </mark>
        ) : (
          part
        )
      )}
    </>
  );
}
