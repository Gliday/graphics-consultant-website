"use client";

import { useEffect, useRef } from "react";

/* Flowing hairlines that bend away from the pointer and glow amber near it. */
export function Warp() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!;
    const g = cv.getContext("2d")!;
    const host = cv.parentElement!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, mx = -9999, my = -9999, sx = -9999, sy = -9999, vis = true, raf = 0;

    const draw = (t: number) => {
      g.clearRect(0, 0, W, H);
      const L = Math.max(16, Math.round(H / 24)), S = Math.max(36, Math.round(W / 16));
      for (let i = 0; i < L; i++) {
        const y0 = ((i + 0.5) * H) / L;
        g.beginPath();
        for (let s = 0; s <= S; s++) {
          const x = (s * W) / S;
          let y = y0 + Math.sin(x * 0.006 + i * 0.42 + t * 0.0005) * 9 + Math.sin(x * 0.013 - i * 0.2 + t * 0.0003) * 4;
          const dx = x - sx, dy = y0 - sy, f = Math.exp(-(dx * dx + dy * dy) / (2 * 150 * 150));
          y += (dy < 0 ? -1 : 1) * f * 48;
          if (s) g.lineTo(x, y); else g.moveTo(x, y);
        }
        g.strokeStyle = "rgba(16,16,20,.13)";
        g.lineWidth = 1;
        g.stroke();
        const hot = Math.exp(-((y0 - sy) * (y0 - sy)) / (2 * 90 * 90));
        if (hot > 0.04 && sx > -999) {
          const gr = g.createLinearGradient(sx - 300, 0, sx + 300, 0);
          gr.addColorStop(0, "rgba(232,167,34,0)");
          gr.addColorStop(0.5, "rgba(232,167,34,1)");
          gr.addColorStop(1, "rgba(232,167,34,0)");
          g.globalAlpha = hot;
          g.strokeStyle = gr;
          g.lineWidth = 2;
          g.stroke();
          g.globalAlpha = 1;
        }
      }
    };
    const size = () => {
      const r = host.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      cv.width = W * d; cv.height = H * d;
      g.setTransform(d, 0, 0, d, 0, 0);
      draw(performance.now());
    };
    size();
    addEventListener("resize", size);

    let io: IntersectionObserver | undefined;
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      mx = e.clientX - r.left; my = e.clientY - r.top;
    };
    if (!reduce) {
      addEventListener("pointermove", onMove, { passive: true });
      io = new IntersectionObserver((es) => (vis = es[0].isIntersecting));
      io.observe(host);
      const loop = (t: number) => {
        if (vis) {
          sx += (mx - sx) * 0.1; sy += (my - sy) * 0.1;
          if (sx < -9000) { sx = mx; sy = my; }
          draw(t);
        }
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }
    return () => {
      removeEventListener("resize", size);
      removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
      io?.disconnect();
    };
  }, []);

  return <canvas id="warp" ref={ref} aria-hidden="true" />;
}
