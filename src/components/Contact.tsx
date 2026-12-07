"use client";

import { FormEvent, useState } from "react";
import { useLanguage } from "./LanguageProvider";

// Formular je odlozeny na v2 (Juraj 7. 12. 2026). Dovtedy je kontakt e-mail a LinkedIn.
// Zapnutie: FORM_ENABLED na true a vo Verceli nastavit CONTACT_WEBHOOK_URL (README).
const FORM_ENABLED = false;
const EMAIL = "juraj@giacko.sk";

const field =
  "w-full bg-transparent border border-line px-4 py-3.5 text-lg text-paper focus:border-signal focus:outline-none transition-colors";

export default function Contact() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  const linkedin = (
    <a
      href="https://www.linkedin.com/in/jurajgiacko/"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-3 text-lg font-medium underline decoration-line decoration-2 underline-offset-8 hover:decoration-signal transition-colors"
    >
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
      LinkedIn
    </a>
  );

  return (
    <section id="kontakt" className="py-24 lg:py-32 border-t border-line">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-x-10 gap-y-12">
          <div className="lg:col-span-5">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] mb-10">
              {t.contact.title}
            </h2>
            {FORM_ENABLED && linkedin}
          </div>

          <div className="lg:col-span-7">
            {!FORM_ENABLED ? (
              <div className="flex flex-col items-start gap-8">
                <a
                  href={`mailto:${EMAIL}`}
                  className="text-2xl sm:text-4xl font-semibold tracking-tight underline decoration-signal decoration-2 underline-offset-8 hover:text-signal transition-colors break-all"
                >
                  {EMAIL}
                </a>
                {linkedin}
                <p className="text-ash">{t.contact.reply}</p>
              </div>
            ) : status === "sent" ? (
              <p
                role="status"
                className="text-2xl sm:text-3xl font-semibold tracking-tight"
              >
                {t.contact.sent}
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-5">
                <label className="block">
                  <span className="block text-ash mb-2">{t.contact.name}</span>
                  <input name="name" required autoComplete="name" className={field} />
                </label>
                <label className="block">
                  <span className="block text-ash mb-2">{t.contact.company}</span>
                  <input name="company" autoComplete="organization" className={field} />
                </label>
                <label className="block">
                  <span className="block text-ash mb-2">{t.contact.email}</span>
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className={field}
                  />
                </label>
                <label className="block">
                  <span className="block text-ash mb-2">{t.contact.team}</span>
                  <input name="team" inputMode="numeric" className={field} />
                </label>
                <fieldset className="sm:col-span-2">
                  <legend className="text-ash mb-2">{t.contact.interest}</legend>
                  <div className="flex flex-wrap gap-3">
                    {t.contact.interests.map((interest) => (
                      <label key={interest} className="cursor-pointer">
                        <input
                          type="radio"
                          name="interest"
                          value={interest}
                          className="peer sr-only"
                        />
                        <span className="block border border-line px-5 py-3 text-lg peer-checked:bg-signal peer-checked:border-signal peer-checked:text-ink peer-focus-visible:outline-3 peer-focus-visible:outline-signal peer-focus-visible:outline-offset-3 hover:border-ash transition-colors">
                          {interest}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <label className="block sm:col-span-2">
                  <span className="block text-ash mb-2">{t.contact.message}</span>
                  <textarea name="message" required rows={5} className={field} />
                </label>
                {/* Pasca na roboty: clovek toto pole nevidi */}
                <input
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center gap-5">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="px-10 py-4 bg-signal text-ink font-semibold hover:bg-paper transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    {status === "sending" ? t.contact.sending : t.contact.send}
                  </button>
                  {status === "error" && (
                    <p role="alert" className="text-lg text-signal">
                      {t.contact.error}
                    </p>
                  )}
                </div>
                <p className="sm:col-span-2 text-sm text-ash">{t.contact.privacy}</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
