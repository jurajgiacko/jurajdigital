"use client";

import Image from "next/image";
import { useLanguage } from "./LanguageProvider";
import Detect from "./Detect";

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="o-mne" className="py-24 lg:py-32 border-t border-line">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-x-10 gap-y-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full max-w-[26rem]">
              <Image
                src="/images/juraj-gravel.jpg"
                alt="Juraj Giacko na bicykli"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 416px, 416px"
              />
              <div className="absolute inset-0 bg-ink/20" />
              <Detect
                label={t.about.tag}
                delay="0s"
                style={{ left: "20%", top: "9%", width: "39%", height: "86%" }}
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] mb-8">
              {t.about.title}
            </h2>
            <p className="text-lg sm:text-xl text-ash leading-relaxed max-w-[38rem]">
              {t.about.text}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
