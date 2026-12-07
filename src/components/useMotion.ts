"use client";

import { useEffect } from "react";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

// One vanilla motion layer for the home page. Elements opt in with data attributes:
// data-rv (gets .in once in view), data-lit (words light up with scroll, exposes --p),
// data-par="0.1" (parallax, exposes --py), data-mag (button leans toward the pointer).
// `key` re-scans the page when its content is re-rendered (language switch).
export function useMotion(key?: unknown) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    document.documentElement.classList.add("js");

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -12% 0px" }
    );
    document.querySelectorAll<HTMLElement>("[data-rv]:not(.in)").forEach((n) => io.observe(n));

    const lit = Array.from(document.querySelectorAll<HTMLElement>("[data-lit]"));
    const par = Array.from(document.querySelectorAll<HTMLElement>("[data-par]"));

    let raf = 0;
    const tick = () => {
      raf = 0;
      const vh = window.innerHeight;
      lit.forEach((m) => {
        const r = m.getBoundingClientRect();
        const p = reduce ? 1 : clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35));
        m.style.setProperty("--p", p.toFixed(3));
      });
      if (!reduce) {
        par.forEach((n) => {
          const r = n.getBoundingClientRect();
          const off = r.top + r.height / 2 - vh / 2;
          n.style.setProperty("--py", `${(-off * Number(n.dataset.par || 0.1)).toFixed(1)}px`);
        });
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    tick();

    const offs: (() => void)[] = [];
    if (fine && !reduce) {
      document.querySelectorAll<HTMLElement>("[data-mag]").forEach((n) => {
        const move = (e: PointerEvent) => {
          const r = n.getBoundingClientRect();
          n.style.setProperty("--mx", `${((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1)}px`);
          n.style.setProperty("--my", `${((e.clientY - r.top - r.height / 2) * 0.28).toFixed(1)}px`);
        };
        const leave = () => {
          n.style.setProperty("--mx", "0px");
          n.style.setProperty("--my", "0px");
        };
        n.addEventListener("pointermove", move);
        n.addEventListener("pointerleave", leave);
        offs.push(() => {
          n.removeEventListener("pointermove", move);
          n.removeEventListener("pointerleave", leave);
        });
      });
    }

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      offs.forEach((f) => f());
      if (raf) cancelAnimationFrame(raf);
    };
  }, [key]);
}
