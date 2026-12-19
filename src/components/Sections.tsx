import { Art } from "./Art";
import { services, process } from "@/content/services";

const WORDS = ["Branding", "Art direction", "UX/UI", "Graphic design", "Brand identities", "Digital experiences"];

export function Marquee() {
  const run = WORDS.map((w) => (
    <span key={w}>
      <b>{w}</b>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0l2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4z" /></svg>
    </span>
  ));
  return (
    <div className="marq" data-hdr="dark" aria-hidden="true">
      <div className="marq__track">{run}{run}</div>
    </div>
  );
}

const SVC_ART: [string, string, number][] = [["halftone", "a", 33], ["rings", "c", 2], ["grid", "f", 6], ["stripes", "e", 14]];

export function ServiceRows() {
  return (
    <div>
      {services.map((s, i) => (
        <article className="svc rv" key={s.title}>
          <div className="svc__l">
            <h3>{s.title}</h3>
            <div>
              <p>{s.description}</p>
              <ul className="tags">{s.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
            </div>
          </div>
          <Art className="svc__art" type={SVC_ART[i][0]} pal={SVC_ART[i][1]} seed={SVC_ART[i][2]} label={`${s.title} — abstract graphic`} />
        </article>
      ))}
    </div>
  );
}

const STEP_ART: [string, string, number][] = [["halftone", "c", 41], ["sunburst", "b", 42], ["blocks", "d", 43], ["waves", "a", 44]];
const HEADS = ["Discover", "Direction", "Design", "Delivery"];

export function ProcessStack() {
  return (
    <ol className="stack">
      {process.map((p, i) => (
        <li className="step" style={{ "--i": i } as React.CSSProperties} key={p.step}>
          <div className="step__head"><span>{String(i + 1).padStart(2, "0")}</span><h3>{HEADS[i]}</h3></div>
          <div className="step__body">
            <p>{p.step} — {p.description}</p>
            <Art className="step__art" type={STEP_ART[i][0]} pal={STEP_ART[i][1]} seed={STEP_ART[i][2]} label={`${HEADS[i]} — abstract graphic`} />
          </div>
        </li>
      ))}
    </ol>
  );
}

export function ScribbleHeading({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="works__head rv">
      <h2 className="display huge">{children}</h2>
      <svg className="scribble" viewBox="0 0 600 120" aria-hidden="true">
        <path pathLength="1" d="M8 86C62 24 128 22 116 72c-10 44-72 30-44-18C108-4 236 38 306 70c78 36 126-36 96-46-22-8-24 52 58 60 62 6 100-30 130-62" />
      </svg>
      {sub && <p className="small">{sub}</p>}
    </div>
  );
}
