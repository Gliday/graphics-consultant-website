/* Generative SVG artwork used across the site (services, process, tiles, panels).
   Deterministic: the same (type, palette, seed) always yields the same markup,
   so it is safe to render on the server. */

export const PAL: Record<string, string[]> = {
  a: ["#101014", "#e8a722", "#ff4b39", "#f4efe4"],
  b: ["#e8a722", "#101014", "#f4efe4", "#ff4b39"],
  c: ["#ff4b39", "#101014", "#f4efe4", "#e8a722"],
  d: ["#0f4c4a", "#f4efe4", "#e8a722", "#ff4b39"],
  e: ["#2a1630", "#e8a722", "#ff4b39", "#f4efe4"],
  f: ["#d9ceb2", "#101014", "#ff4b39", "#e8a722"],
};

export function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type R = () => number;
type Gen = (r: R, p: string[]) => string;
const i = (n: number) => Math.trunc(n);

const G: Record<string, Gen> = {
  rings(r, p) {
    const cx = i(300 + r() * 200), cy = i(200 + r() * 200);
    let s = "";
    for (let k = 0; k < 7; k++) {
      s += `<circle class="drift" style="--d:${(r() * 8 + 6).toFixed(1)}s;--dx:${i(r() * 34 - 17)}px;--dy:${i(r() * 34 - 17)}px" cx="${cx}" cy="${cy}" r="${360 - k * 48}" fill="${p[1 + (k % 3)]}"/>`;
    }
    return s + `<circle cx="${cx}" cy="${cy}" r="30" fill="${p[0]}"/>`;
  },
  halftone(r, p) {
    const cols = 26, rows = 20, sx = 800 / cols, sy = 600 / rows, cx = r() * 800, cy = r() * 600;
    let s = "";
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < cols; x++) {
        const px = (x + 0.5) * sx, py = (y + 0.5) * sy;
        const d = Math.hypot(px - cx, py - cy) / 720;
        const rad = Math.max(0, (1 - d) * sx * 0.56);
        if (rad > 1) s += `<circle cx="${i(px)}" cy="${i(py)}" r="${rad.toFixed(1)}" fill="${p[1]}"/>`;
      }
    return (
      s +
      `<path class="spin" style="transform-origin:${i(cx)}px ${i(cy)}px;--sd:46s" d="M${i(cx - 130)} ${i(cy)}A130 130 0 0 1 ${i(cx + 130)} ${i(cy)}Z" fill="${p[2]}"/><circle class="drift" style="--d:7s;--dx:30px;--dy:-26px" cx="${i(cx + 90)}" cy="${i(cy + 70)}" r="34" fill="${p[3]}"/>`
    );
  },
  blocks(r, p) {
    let s = "";
    const c = 200;
    for (let y = 0; y < 3; y++)
      for (let x = 0; x < 4; x++) {
        const X = x * c, Y = y * c, col = p[1 + i(r() * 3)], k = i(r() * 7);
        const dr = k === 6 ? ` class="drift" style="--d:${(r() * 5 + 5).toFixed(1)}s;--dx:${i(r() * 40 - 20)}px;--dy:0px"` : "";
        if (k === 0) s += `<rect x="${X}" y="${Y}" width="${c}" height="${c}" fill="${col}"/>`;
        else if (k === 1) s += `<path d="M${X} ${Y + c}A${c} ${c} 0 0 1 ${X + c} ${Y}V${Y + c}Z" fill="${col}"/>`;
        else if (k === 2) s += `<circle cx="${X + c / 2}" cy="${Y + c / 2}" r="${c / 2 - 10}" fill="${col}"/>`;
        else if (k === 3) s += `<path d="M${X} ${Y}h${c}L${X} ${Y + c}Z" fill="${col}"/>`;
        else if (k === 4) s += `<path d="M${X} ${Y + c / 2}a${c / 2} ${c / 2} 0 0 1 ${c} 0Z" fill="${col}"/>`;
        else if (k === 5) s += `<rect x="${X + c / 4}" y="${Y}" width="${c / 2}" height="${c}" fill="${col}"/>`;
        else s += `<circle${dr} cx="${X + c / 2}" cy="${Y + c / 2}" r="${c / 4}" fill="${col}"/>`;
      }
    return s;
  },
  stripes(r, p) {
    let s = '<g style="transform:rotate(-24deg);transform-origin:400px 300px">', x = -400, k = 0;
    while (x < 1200) {
      const w = 30 + r() * 90;
      s += `<rect x="${i(x)}" y="-400" width="${i(w)}" height="1400" fill="${p[1 + (k % 3)]}"/>`;
      x += w + i(r() * 30);
      k++;
    }
    const cx = i(200 + r() * 400);
    return s + `</g><circle class="drift" style="--d:8s;--dx:40px;--dy:-30px" cx="${cx}" cy="300" r="150" fill="${p[0]}"/><circle cx="${cx}" cy="300" r="62" fill="${p[3]}"/>`;
  },
  waves(r, p) {
    let s = `<circle class="drift" style="--d:10s;--dx:0px;--dy:-26px" cx="${i(200 + r() * 400)}" cy="${i(150 + r() * 80)}" r="112" fill="${p[2]}"/>`;
    for (let k = 0; k < 6; k++) {
      const y = 220 + k * 70, a = 30 + r() * 40;
      let d = `M-50 ${y}`;
      for (let x = -50; x <= 850; x += 50) d += `Q${x + 25} ${y + ((x / 50) % 2 ? a : -a)} ${x + 50} ${y}`;
      s += `<path class="wave" style="--d:${(7 + k * 1.3).toFixed(1)}s" d="${d}V700H-50Z" fill="${p[1 + (k % 3)]}"/>`;
    }
    return s;
  },
  sunburst(r, p) {
    const n = 24 + i(r() * 12) * 2;
    let s = `<g class="spin" style="transform-origin:400px 300px;--sd:${i(50 + r() * 30)}s">`;
    for (let k = 0; k < n; k += 2) {
      const a0 = (k / n) * Math.PI * 2, a1 = ((k + 1) / n) * Math.PI * 2;
      s += `<path d="M400 300L${i(400 + Math.cos(a0) * 900)} ${i(300 + Math.sin(a0) * 900)}L${i(400 + Math.cos(a1) * 900)} ${i(300 + Math.sin(a1) * 900)}Z" fill="${p[1]}"/>`;
    }
    return s + `</g><circle cx="400" cy="300" r="124" fill="${p[2]}"/><circle cx="400" cy="300" r="66" fill="${p[0]}"/><circle class="drift" style="--d:6s;--dx:0px;--dy:-14px" cx="400" cy="300" r="26" fill="${p[3]}"/>`;
  },
  grid(r, p) {
    let d = "";
    for (let x = 0; x <= 800; x += 50) d += `M${x} 0V600`;
    for (let y = 0; y <= 600; y += 50) d += `M0 ${y}H800`;
    return `<path d="${d}" stroke="${p[1]}" stroke-opacity=".3" fill="none"/><g style="transform:rotate(-8deg);transform-origin:400px 300px"><rect class="drift" style="--d:7s;--dx:70px;--dy:0px" x="-120" y="${i(210 + r() * 100)}" width="1050" height="74" fill="${p[2]}"/></g><circle class="drift" style="--d:9s;--dx:-40px;--dy:30px" cx="${i(520 + r() * 140)}" cy="${i(160 + r() * 120)}" r="84" fill="${p[3]}"/>`;
  },
  hero(r, p) {
    let s = G.halftone(r, p);
    const cx = 560, cy = 330;
    for (let k = 0; k < 5; k++)
      s += `<circle class="spin" style="transform-origin:${cx}px ${cy}px;--sd:${70 + k * 20}s" cx="${cx}" cy="${cy}" r="${90 + k * 58}" fill="none" stroke="${p[3]}" stroke-opacity=".32" stroke-dasharray="${6 + k * 10} ${14 + k * 8}"/>`;
    return s + `<circle class="drift" style="--d:9s;--dx:-30px;--dy:22px" cx="${cx}" cy="${cy}" r="70" fill="${p[2]}"/>`;
  },
};

export type ArtType = "rings" | "halftone" | "blocks" | "stripes" | "waves" | "sunburst" | "grid" | "hero" | string;

export function makeArt(type: ArtType, pal: string, seed: number) {
  const r = rng(seed || 1), p = PAL[pal] || PAL.a;
  const body = type.split("+").map((t) => (G[t] || G.rings)(r, p)).join("");
  return `<svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="800" height="600" fill="${p[0]}"/>${body}</svg>`;
}

/* Topographic contour lines: decorative backdrop for dark sections. */
export function topo(seed: number) {
  const r = rng(seed);
  let s = "";
  const cx = 500 + r() * 600, cy = 200 + r() * 500;
  for (let k = 0; k < 16; k++) {
    const base = 50 + k * 54, p1 = r() * 6, p2 = r() * 6, p3 = r() * 6;
    let d = "";
    for (let a = 0; a <= 72; a++) {
      const th = (a / 72) * Math.PI * 2;
      const rr = base + Math.sin(th * 2 + p1 + k * 0.35) * (14 + k * 1.2) + Math.sin(th * 3 + p2) * (9 + k * 0.8) + Math.sin(th * 5 + p3 + k * 0.2) * 5;
      d += (a ? "L" : "M") + (cx + Math.cos(th) * rr * 1.4).toFixed(1) + " " + (cy + Math.sin(th) * rr * 0.8).toFixed(1);
    }
    s += `<path d="${d}Z" fill="none" stroke="#f4efe4" stroke-opacity="${k % 4 === 0 ? 0.1 : 0.05}" stroke-width="1.2"/>`;
  }
  return `<svg class="topo" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${s}</svg>`;
}
