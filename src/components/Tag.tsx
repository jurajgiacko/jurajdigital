"use client";

import { useEffect, useRef } from "react";

// Detection label. A trailing confidence ("0.99") counts up while the label types in,
// i.e. when its CSS animation starts. The text itself always comes from translations,
// so without the animation (or without JS) the label simply shows its final value.
export default function Tag({ label, className = "" }: { label: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const m = label.match(/^(.*?)(\d\.\d\d)$/);

  useEffect(() => {
    const el = ref.current;
    const num = el?.querySelector(".tag-num")?.firstChild;
    if (!el || !num) return;
    let raf = 0;
    const onStart = (e: AnimationEvent) => {
      if (e.target !== el) return;
      const final = num.nodeValue || "";
      const target = Number(final);
      const t0 = performance.now();
      const run = (now: number) => {
        const k = Math.min(1, (now - t0) / 650);
        num.nodeValue = k < 1 ? (target * (1 - Math.pow(1 - k, 3))).toFixed(2) : final;
        if (k < 1) raf = requestAnimationFrame(run);
      };
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(run);
    };
    el.addEventListener("animationstart", onStart);
    return () => {
      el.removeEventListener("animationstart", onStart);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <span ref={ref} className={`tag ${className}`}>
      {m ? (
        <>
          {m[1]}
          <span className="tag-num">{m[2]}</span>
        </>
      ) : (
        label
      )}
    </span>
  );
}
