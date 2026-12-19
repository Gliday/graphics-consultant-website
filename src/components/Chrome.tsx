"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { makeArt } from "@/lib/art";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export function Chrome() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const openRef = useRef(false);
  const pending = useRef(false);
  const busy = useRef(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const menuEl = useRef<HTMLElement>(null);

  /* ---------- one-off setup: loader, scroll engine, cursor, shortcuts ---------- */
  useEffect(() => {
    const root = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(pointer:fine)").matches;
    const shutter = document.getElementById("shutter")!;
    const loader = document.getElementById("loader");
    const count = document.getElementById("count");
    const hdr = document.getElementById("hdr")!;
    const rule = hdr.querySelector<HTMLElement>(".hdr__rule")!;
    const cleanups: Array<() => void> = [];

    /* loader (first visit of the session only) */
    const first = root.classList.contains("ycfirst");
    const markSeen = () => {
      try { sessionStorage.setItem("yc", "1"); } catch {}
    };
    if (reduce || !first) {
      shutter.classList.remove("on", "hold", "boot");
      loader?.remove();
      root.classList.add("is-ready");
      markSeen();
    } else {
      const t0 = performance.now(), dur = 1300;
      let raf = 0;
      const step = (t: number) => {
        const k = clamp((t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        if (count) count.textContent = String(Math.round(e * 100));
        if (k < 1) raf = requestAnimationFrame(step);
        else
          setTimeout(() => {
            shutter.classList.remove("on", "hold");
            shutter.classList.add("out");
            loader?.classList.add("gone");
            root.classList.add("is-ready");
            markSeen();
            setTimeout(() => {
              shutter.classList.remove("out", "boot");
              loader?.remove();
            }, 1200);
          }, 180);
      };
      raf = requestAnimationFrame(step);
      cleanups.push(() => cancelAnimationFrame(raf));
    }

    /* scroll engine: progress line + header colour */
    let ticking = false;
    const frame = () => {
      ticking = false;
      const vh = innerHeight, sy = scrollY, max = root.scrollHeight - vh;
      rule.style.setProperty("--sp", max > 0 ? (sy / max).toFixed(4) : "0");
      if (!openRef.current) {
        let light = false;
        const y = 34;
        for (const s of document.querySelectorAll<HTMLElement>("[data-hdr]")) {
          const r = s.getBoundingClientRect();
          if (r.top <= y && r.bottom > y) {
            const m = s.dataset.hdr;
            if (m === "expand") {
              const panel = s.querySelector(".expand__panel");
              if (panel) {
                const pr = panel.getBoundingClientRect();
                light = pr.top < y && pr.bottom > y;
              }
            } else light = m === "dark";
            break;
          }
        }
        hdr.classList.toggle("light", light);
        hdr.classList.toggle("solid", !light && sy > 120);
      }
    };
    const req = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(frame); }
    };
    addEventListener("scroll", req, { passive: true });
    addEventListener("resize", req);
    frame();
    cleanups.push(() => { removeEventListener("scroll", req); removeEventListener("resize", req); });

    /* Escape closes the menu */
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && openRef.current) closeMenu();
    };
    addEventListener("keydown", onKey);
    cleanups.push(() => removeEventListener("keydown", onKey));

    /* cursor + magnetic buttons (fine pointers only) */
    if (fine && !reduce) {
      root.classList.add("has-cursor");
      const c = document.getElementById("cursor")!, lab = document.getElementById("cursorLabel")!;
      let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, n = 0, raf = 0;
      let mag: HTMLElement | null = null;
      const setLabel = (el: Element | null) => {
        const t = el && el.closest<HTMLElement>("[data-cursor]");
        if (t) { lab.textContent = t.dataset.cursor || ""; c.classList.add("big"); }
        else c.classList.remove("big");
      };
      const onMove = (e: PointerEvent) => {
        if (!c.classList.contains("live")) { cx = e.clientX; cy = e.clientY; c.classList.add("live"); }
        x = e.clientX; y = e.clientY;
        setLabel(e.target as Element);
        const m = (e.target as Element).closest<HTMLElement>(".mag");
        if (mag && mag !== m) { mag.style.transition = "transform .6s cubic-bezier(.22,1,.36,1)"; mag.style.transform = ""; }
        mag = m;
        if (m) {
          m.style.transition = "";
          const r = m.getBoundingClientRect();
          m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
        }
      };
      addEventListener("pointermove", onMove, { passive: true });
      const loop = () => {
        cx += (x - cx) * 0.2; cy += (y - cy) * 0.2;
        c.style.transform = `translate(${cx}px,${cy}px)`;
        if (++n % 8 === 0 && c.classList.contains("live")) setLabel(document.elementFromPoint(x, y));
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      cleanups.push(() => { removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); root.classList.remove("has-cursor"); });
    }

    /* shutter page transitions for every internal link */
    const cover = () => { shutter.classList.remove("out", "hold", "boot"); shutter.classList.add("on"); };
    const uncover = () => {
      shutter.classList.remove("on"); shutter.classList.add("out");
      setTimeout(() => { shutter.classList.remove("out"); busy.current = false; }, 900);
    };
    const jump = (hash: string) => {
      const el = hash ? document.querySelector(hash) : null;
      const y = el ? el.getBoundingClientRect().top + scrollY : 0;
      window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
    };
    const onClick = (e: MouseEvent) => {
      if (reduce || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest("a");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download") || a.classList.contains("skip")) return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      let url: URL;
      try { url = new URL(href, location.href); } catch { return; }
      if (url.origin !== location.origin) return;
      const same = url.pathname === location.pathname;
      if (same && url.search === location.search && !url.hash && scrollY < 4) { e.preventDefault(); return; }
      e.preventDefault();
      if (busy.current) return;
      busy.current = true;
      cover();
      setTimeout(() => {
        closeMenu(true);
        if (same) { jump(url.hash); uncover(); }
        else {
          pending.current = true;
          router.push(url.pathname + url.search + url.hash);
          setTimeout(() => { if (pending.current) { pending.current = false; uncover(); } }, 4000);
        }
      }, 850);
    };
    document.addEventListener("click", onClick, true);
    cleanups.push(() => document.removeEventListener("click", onClick, true));

    /* corner widget hides while the end frame is on screen */
    const now = document.getElementById("now");
    const endIO = new IntersectionObserver((es) => now?.classList.toggle("hide", es[0].isIntersecting), { threshold: 0.08 });
    const watchEnd = () => { endIO.disconnect(); const e = document.getElementById("endcap"); if (e) endIO.observe(e); };
    watchEnd();
    (window as unknown as { __ycWatchEnd?: () => void }).__ycWatchEnd = watchEnd;
    cleanups.push(() => endIO.disconnect());

    return () => cleanups.forEach((f) => f());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------- per-route: reveal observers, uncover after navigation ---------- */
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shutter = document.getElementById("shutter")!;
    if (pending.current) {
      pending.current = false;
      shutter.classList.remove("on");
      shutter.classList.add("out");
      setTimeout(() => { shutter.classList.remove("out"); busy.current = false; }, 900);
    }
    (window as unknown as { __ycWatchEnd?: () => void }).__ycWatchEnd?.();
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
    );
    const id = requestAnimationFrame(() => {
      document.querySelectorAll<HTMLElement>(".rv:not(.in), .step:not(.in)").forEach((el, i) => {
        if (reduce) { el.classList.add("in"); return; }
        if (el.classList.contains("rv") && !el.style.getPropertyValue("--dl")) el.style.setProperty("--dl", (i % 3) * 0.08 + "s");
        io.observe(el);
      });
    });
    return () => { cancelAnimationFrame(id); io.disconnect(); };
  }, [pathname]);

  /* ---------- menu ---------- */
  function setInert(v: boolean) {
    for (const sel of ["main", "#endcap"]) {
      const el = document.querySelector(sel);
      if (el) { if (v) el.setAttribute("inert", ""); else el.removeAttribute("inert"); }
    }
  }
  function openMenu() {
    const r = menuBtn.current!.getBoundingClientRect();
    menuEl.current!.style.setProperty("--mx", r.left + r.width / 2 + "px");
    menuEl.current!.style.setProperty("--my", r.top + r.height / 2 + "px");
    openRef.current = true; setOpen(true); setInert(true);
    document.documentElement.classList.add("menu-open");
    document.getElementById("hdr")?.classList.remove("light", "solid");
  }
  function closeMenu(instant = false) {
    if (!openRef.current) return;
    openRef.current = false; setOpen(false); setInert(false);
    document.documentElement.classList.remove("menu-open");
    const m = menuEl.current;
    if (instant && m) {
      m.style.transition = "none";
      requestAnimationFrame(() => requestAnimationFrame(() => (m.style.transition = "")));
    }
  }

  return (
    <>
      <div className="shutter boot on hold" id="shutter" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5, 6].map((n) => (
          <i key={n} style={{ "--n": n } as React.CSSProperties} />
        ))}
      </div>
      <div className="loader" id="loader" aria-hidden="true">
        <div>
          <b id="count">0</b>
          <span>YC Studio — loading</span>
        </div>
      </div>

      <a className="skip" href="#main">Skip to content</a>

      <header className="hdr" id="hdr">
        <div className="hdr__bar">
          <Link className="logo" href="/" aria-label="YC Studio — home">
            <i />
            {site.name}
          </Link>
          <div className="hdr__r">
            <Link className="pill hide-sm" href="/contact">Contact now</Link>
            <button
              ref={menuBtn}
              className="menubtn"
              type="button"
              aria-expanded={open}
              aria-controls="menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => (openRef.current ? closeMenu() : openMenu())}
            >
              <span className="dots" aria-hidden="true"><i /><i /><i /><i /></span>
            </button>
          </div>
        </div>
        <div className="hdr__rule"><b /></div>
      </header>

      <nav ref={menuEl} className={"menu" + (open ? " open" : "")} id="menu" aria-label="Main menu" aria-hidden={!open}>
        <div className="menu__top">
          <div className="menu__mail">
            <span className="eyebrow" style={{ display: "block", marginBottom: 8 }}>Get in touch</span>
            <a href={`mailto:${site.email}`} tabIndex={open ? 0 : -1}>{site.email}</a>
          </div>
          <div>
            <span className="eyebrow" style={{ display: "block", marginBottom: 10, opacity: 0.5 }}>Menu</span>
            <ul className="menu__nav">
              {site.nav.map((item, i) => (
                <li key={item.href}>
                  <Link href={item.href} style={{ "--n": i } as React.CSSProperties} tabIndex={open ? 0 : -1}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div />
        <div className="menu__bot">
          <p className="display menu__name">Yuka<br />Creates</p>
          <div className="art menu__tile" role="img" aria-label="Abstract geometric graphic" dangerouslySetInnerHTML={{ __html: makeArt("blocks", "a", 31) }} />
        </div>
      </nav>

      <Link className="now" id="now" href="/contact" aria-label="Available for new projects — request a quote">
        <span className="now__ring">
          <svg viewBox="0 0 38 38" aria-hidden="true"><circle cx="19" cy="19" r="17" fill="none" stroke="#e8a722" strokeWidth="1.6" strokeDasharray="2 5" strokeLinecap="round" /></svg>
          <i />
        </span>
        <span className="now__t"><small>Nairobi · <NowClock /></small>Available for new projects →</span>
      </Link>

      <div className="cursor" id="cursor" aria-hidden="true"><span id="cursorLabel" /></div>
    </>
  );
}

function NowClock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-US", { timeZone: "Africa/Nairobi", hour: "2-digit", minute: "2-digit", hour12: true });
    const tick = () => setT(f.format(new Date()));
    tick();
    const id = setInterval(tick, 20000);
    return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{t || "--:--"}</span>;
}
