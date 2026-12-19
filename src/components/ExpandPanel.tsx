"use client";

import { useEffect, useRef } from "react";
import { makeArt } from "@/lib/art";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* A graphic panel that grows to full-bleed as you scroll through it. */
export function ExpandPanel() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ticking = false;
    const frame = () => {
      ticking = false;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--p", clamp(-r.top / (innerHeight * 0.95)).toFixed(4));
    };
    const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
    addEventListener("scroll", req, { passive: true });
    addEventListener("resize", req);
    frame();
    return () => { removeEventListener("scroll", req); removeEventListener("resize", req); };
  }, []);

  return (
    <div className="expand" ref={ref} data-hdr="expand">
      <div className="expand__sticky">
        <div className="expand__panel">
          <div
            className="art"
            role="img"
            aria-label="Animated abstract graphic: halftone dots, rings and arcs in ink, amber and signal red"
            dangerouslySetInnerHTML={{ __html: makeArt("hero", "a", 4) }}
          />
          <div className="expand__shade" />
          <span className="scrollcue">Scroll</span>
          <div className="expand__copy">
            <p className="eyebrow">Brand identities · Art direction · Digital · Graphic design</p>
            <h2 className="display">
              Design with<br />a <em>point of view.</em>
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
}
