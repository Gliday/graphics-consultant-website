"use client";

import { useEffect, useRef } from "react";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* Statement that lights up word by word as it scrolls into view.
   Wrap a word in *asterisks* to set it in the serif accent style. */
export function WordReveal({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current!;
    const spans = [...el.querySelectorAll<HTMLElement>(".w")];
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { spans.forEach((s) => s.classList.add("on")); return; }
    let ticking = false;
    const frame = () => {
      ticking = false;
      const vh = innerHeight, r = el.getBoundingClientRect();
      const t = clamp((vh * 0.82 - r.top) / (r.height + vh * 0.35));
      spans.forEach((s, i) => s.classList.toggle("on", i / spans.length < t * 1.05));
    };
    const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
    addEventListener("scroll", req, { passive: true });
    addEventListener("resize", req);
    frame();
    return () => { removeEventListener("scroll", req); removeEventListener("resize", req); };
  }, []);

  return (
    <p className="statement" ref={ref}>
      {words.map((w, i) => (
        <span key={i}>
          <span className={"w" + (w.startsWith("*") ? " ser" : "")}>{w.replace(/\*/g, "")}</span>{" "}
        </span>
      ))}
    </p>
  );
}
