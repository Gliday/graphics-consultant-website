import type { Metadata } from "next";
import Image from "next/image";
import { Endcap } from "@/components/Endcap";
import { Art } from "@/components/Art";
import { WordReveal } from "@/components/WordReveal";
import { bio, experience, additionalHighlights, tools } from "@/content/about";
import { projectImages } from "@/content/projects";

export const metadata: Metadata = {
  title: "About",
  description: "Yuka Gliday is a multidisciplinary creative designer specialising in UX/UI, branding and graphic design.",
};

const logofolio = projectImages("logofolio")[0];

export default function AboutPage() {
  return (
    <>
      <main id="main">
        <section className="phero" data-hdr="light-bg">
          <h1 className="display">About <span className="ser">Yuka</span></h1>
          <p className="rv">{bio.intro}</p>
        </section>

        <section className="about" style={{ paddingTop: 0 }} data-hdr="light-bg">
          <div className="g12">
            <div className="about__side rv"><Art className="tile" type="blocks" pal="a" seed={11} label="Abstract geometric portrait tile" /></div>
            <div className="about__main">
              <WordReveal text="I’m a creative designer specialising in *UX/UI,* *branding,* *VFX* and graphic design — with over eight years of hands-on experience across agency and studio settings." />
              {bio.body.map((p) => <p key={p} className="small rv" style={{ marginBottom: 18, maxWidth: "52ch" }}>{p}</p>)}
            </div>
          </div>
        </section>

        <section className="works" data-hdr="dark" style={{ borderRadius: 0 }}>
          <h2 className="display rv" style={{ fontSize: "clamp(36px,6vw,100px)" }}>Experience</h2>
          <div className="rule" />
          <ol style={{ listStyle: "none", marginTop: "clamp(24px,3vw,44px)" }}>
            {experience.map((e) => (
              <li key={`${e.role}-${e.org}`} className="rv grid gap-2 border-b border-[var(--edge)] py-7 md:grid-cols-[200px_1fr_1.4fr] md:gap-8">
                <p className="eyebrow" style={{ color: "var(--amber)" }}>{e.period}</p>
                <div>
                  <h3 className="display" style={{ fontSize: "clamp(18px,1.8vw,26px)", textTransform: "none", lineHeight: 1.05 }}>{e.role}</h3>
                  <p style={{ opacity: 0.6, marginTop: 4 }}>{e.org}</p>
                </div>
                {e.description && <p className="small" style={{ color: "rgba(244,239,228,.72)", maxWidth: "56ch" }}>{e.description}</p>}
              </li>
            ))}
          </ol>
          <div className="rv" style={{ marginTop: 36 }}>
            <p className="eyebrow" style={{ opacity: 0.5, marginBottom: 12 }}>Additional highlights</p>
            <ul className="small" style={{ color: "rgba(244,239,228,.72)", maxWidth: "70ch" }}>
              {additionalHighlights.map((h) => <li key={h} style={{ marginBottom: 6 }}>• {h}</li>)}
            </ul>
          </div>
        </section>

        <section className="services" data-hdr="light-bg">
          <p className="eyebrow rv" style={{ opacity: 0.5 }}>Tools</p>
          <ul className="tags rv" style={{ marginTop: 14 }}>{tools.map((t) => <li key={t} style={{ fontSize: 12, padding: "7px 14px" }}>{t}</li>)}</ul>
          {logofolio && (
            <div className="rv" style={{ marginTop: "clamp(40px,6vw,90px)" }}>
              <p className="eyebrow" style={{ opacity: 0.5, textAlign: "center" }}>Selected clients</p>
              <div className="relative mx-auto mt-8 aspect-[3/2] max-w-4xl">
                <Image src={logofolio.src} alt="A selection of client logos and marks designed by Yuka Gliday" fill sizes="(min-width: 1024px) 900px, 100vw" className="object-contain" />
              </div>
            </div>
          )}
        </section>
      </main>
      <Endcap />
    </>
  );
}
