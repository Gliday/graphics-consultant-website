"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";

export type WallItem = {
  slug: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  emblem: string;
  reveal: string;
  ar: string;
};

const img = (src: string, w: number) => `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=75`;
const N = 7;

/* Dark wall of notched project cards. Move over a card (or let it scroll into view on touch)
   and a liquid blob follows the pointer, revealing a second image and the project story. */
export function ProjectWall({ items, categories }: { items: WallItem[]; categories?: string[] }) {
  const [active, setActive] = useState("All");
  const shown = useMemo(() => (active === "All" ? items : items.filter((i) => i.category === active)), [active, items]);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wall = root.current;
    if (!wall) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(pointer:fine)").matches;
    const cleanups: Array<() => void> = [];
    const cards = [...wall.querySelectorAll<HTMLElement>(".pc")];

    /* lazy-arm the images when a card is near the viewport */
    const armIO = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.querySelectorAll<SVGImageElement>("image[data-src]").forEach((im) => {
        im.setAttribute("href", im.dataset.src!);
        im.removeAttribute("data-src");
      });
      armIO.unobserve(e.target);
    }), { rootMargin: "900px 0px" });
    cards.forEach((c) => armIO.observe(c));
    cleanups.push(() => armIO.disconnect());

    type Blob = { el: HTMLElement; svg: SVGSVGElement; link: HTMLElement; c: SVGCircleElement[]; pos: { x: number; y: number }[]; tx: number; ty: number; g: number; tg: number; auto: boolean; on: boolean; seed: number };
    const blobs: Blob[] = cards.map((el, i) => ({
      el, svg: el.querySelector("svg")!, link: el.querySelector<HTMLElement>(".pc__btn")!,
      c: [...el.querySelectorAll<SVGCircleElement>(".mc")],
      pos: Array.from({ length: N }, () => ({ x: 400, y: 300 })), tx: 400, ty: 300, g: 0, tg: 0, auto: false, on: false, seed: i,
    }));
    const setLive = (b: Blob, v: boolean) => b.el.classList.toggle("live", v);
    const toView = (b: Blob, e: PointerEvent) => {
      const m = b.svg.getScreenCTM();
      if (!m) return;
      const pt = b.svg.createSVGPoint();
      pt.x = e.clientX; pt.y = e.clientY;
      const p = pt.matrixTransform(m.inverse());
      b.tx = p.x; b.ty = p.y;
    };
    blobs.forEach((b) => {
      const enter = (e: PointerEvent) => {
        if (e.pointerType === "touch") return;
        toView(b, e);
        if (!b.tg) b.pos.forEach((p) => { p.x = b.tx; p.y = b.ty; });
        b.tg = 1; setLive(b, true);
      };
      const move = (e: PointerEvent) => { if (e.pointerType !== "touch") toView(b, e); };
      const leave = () => { if (!b.auto) { b.tg = 0; setLive(b, false); } };
      const focus = () => {
        if (b.auto) return;
        b.tx = 400; b.ty = 300; b.pos.forEach((p) => { p.x = 400; p.y = 300; });
        b.tg = 1; setLive(b, true);
      };
      const blur = () => { if (!b.auto) { b.tg = 0; setLive(b, false); } };
      b.link.addEventListener("pointerenter", enter);
      b.link.addEventListener("pointermove", move);
      b.link.addEventListener("pointerleave", leave);
      b.link.addEventListener("focus", focus);
      b.link.addEventListener("blur", blur);
      cleanups.push(() => {
        b.link.removeEventListener("pointerenter", enter);
        b.link.removeEventListener("pointermove", move);
        b.link.removeEventListener("pointerleave", leave);
        b.link.removeEventListener("focus", focus);
        b.link.removeEventListener("blur", blur);
      });
    });

    let raf = 0;
    const loop = (t: number) => {
      for (const b of blobs) {
        if (b.auto) { const k = t / 1000 + b.seed * 1.7; b.tx = 400 + Math.cos(k * 0.9) * 170; b.ty = 300 + Math.sin(k * 1.25) * 120; }
        if (b.g < 0.002 && b.tg === 0) { if (b.on) { b.c.forEach((c) => c.setAttribute("r", "0")); b.on = false; } continue; }
        b.on = true;
        b.g = reduce ? b.tg : b.g + (b.tg - b.g) * 0.1;
        for (let j = 0; j < N; j++) {
          const p = b.pos[j], e = reduce ? 1 : 0.36 - j * 0.04;
          p.x += (b.tx - p.x) * e; p.y += (b.ty - p.y) * e;
          const c = b.c[j];
          c.setAttribute("cx", p.x.toFixed(1)); c.setAttribute("cy", p.y.toFixed(1)); c.setAttribute("r", (b.g * (165 - j * 14)).toFixed(1));
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    cleanups.push(() => cancelAnimationFrame(raf));

    /* touch / no-hover: the liquid roams on its own while a card is centred on screen */
    if (!fine) {
      const tio = new IntersectionObserver((es) => es.forEach((e) => {
        const b = blobs.find((x) => x.el === e.target);
        if (!b) return;
        b.auto = e.intersectionRatio > 0.55; b.tg = b.auto ? 0.85 : 0; setLive(b, b.auto);
      }), { threshold: [0, 0.55, 1] });
      blobs.forEach((b) => tio.observe(b.el));
      cleanups.push(() => tio.disconnect());
    }

    /* parallax: columns drift at different speeds */
    if (!reduce) {
      let ticking = false;
      const frame = () => {
        ticking = false;
        const vh = innerHeight, wr = wall.getBoundingClientRect();
        const n = innerWidth < 760 ? 1 : innerWidth < 1100 ? 2 : 3;
        const par = n === 3 ? [0, -0.075, 0.05] : n === 2 ? [0, -0.06] : [0];
        const per = Math.ceil(cards.length / n), mid = wr.top + wr.height / 2 - vh / 2;
        cards.forEach((c, i) => { c.style.transform = `translate3d(0,${(mid * (par[Math.floor(i / per)] || 0)).toFixed(1)}px,0)`; });
      };
      const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
      addEventListener("scroll", req, { passive: true });
      addEventListener("resize", req);
      frame();
      cleanups.push(() => { removeEventListener("scroll", req); removeEventListener("resize", req); });
    }

    return () => cleanups.forEach((f) => f());
  }, [shown]);

  return (
    <>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
        <defs>
          <filter id="goo" filterUnits="userSpaceOnUse" x="0" y="0" width="800" height="600" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="15" result="b" />
            <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 30 -13" />
          </filter>
        </defs>
      </svg>

      {categories && (
        <div className="chips" role="group" aria-label="Filter projects by discipline">
          {["All", ...categories].map((c) => (
            <button key={c} type="button" className="chip" aria-pressed={active === c} onClick={() => setActive(c)}>{c}</button>
          ))}
        </div>
      )}

      <div className="wall" ref={root}>
        {shown.map((w) => {
          const s = w.slug;
          return (
            <article className="pc" key={s}>
              <Link className="pc__btn" href={`/work/${s}`} data-cursor="Open" aria-label={`Open project: ${w.title}`}>
                <span className="pcard" style={{ "--ar": w.ar } as CSSProperties}>
                  <span className="pcard__in">
                    <span className="art pcard__art">
                      <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
                        <defs>
                          <clipPath id={`ce-${s}`}><circle cx="400" cy="300" r="176" /></clipPath>
                          <pattern id={`dg-${s}`} width="34" height="34" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.6" fill="#fff" fillOpacity=".1" /></pattern>
                          <mask id={`mk-${s}`} maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="600">
                            <g filter="url(#goo)">
                              {Array.from({ length: N }, (_, j) => <circle key={j} className="mc" cx="400" cy="300" r="0" fill="#fff" />)}
                            </g>
                          </mask>
                        </defs>
                        <rect width="800" height="600" fill="#17171c" />
                        <rect width="800" height="600" fill={`url(#dg-${s})`} />
                        <g className="drift" style={{ "--d": "6.5s", "--dx": "0px", "--dy": "-14px" } as CSSProperties}>
                          <circle className="spin" style={{ transformOrigin: "400px 300px", "--sd": "28s" } as CSSProperties} cx="400" cy="300" r="204" fill="none" stroke="#e8a722" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 15" />
                          <circle cx="400" cy="300" r="176" fill="#212128" />
                          <g clipPath={`url(#ce-${s})`}>
                            <image data-src={img(w.emblem, 384)} x="224" y="124" width="352" height="352" preserveAspectRatio="xMidYMid slice" />
                          </g>
                        </g>
                        <g mask={`url(#mk-${s})`}>
                          <rect width="800" height="600" fill="#17171c" />
                          <image data-src={img(w.reveal, 828)} x="0" y="0" width="800" height="600" preserveAspectRatio="xMidYMid slice" />
                        </g>
                      </svg>
                    </span>
                    <span className="pcard__story">
                      <em>{w.category} · {w.year}</em>
                      <strong>{w.title}</strong>
                      <span>{w.summary}</span>
                      <em>View case study →</em>
                    </span>
                  </span>
                </span>
                <span className="pc__cap"><i style={{ fontStyle: "normal" }}>{w.category}</i><b>{w.year}</b></span>
              </Link>
              <h3 className="pc__title">{w.title}</h3>
            </article>
          );
        })}
      </div>
      {shown.length === 0 && <p className="empty">No projects in this category yet.</p>}
    </>
  );
}
