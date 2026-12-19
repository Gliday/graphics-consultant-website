import Link from "next/link";
import { Warp } from "@/components/Warp";
import { Clock } from "@/components/Clock";
import { ExpandPanel } from "@/components/ExpandPanel";
import { WordReveal } from "@/components/WordReveal";
import { CountUp } from "@/components/CountUp";
import { ProjectWall } from "@/components/ProjectWall";
import { Art } from "@/components/Art";
import { Endcap } from "@/components/Endcap";
import { Marquee, ServiceRows, ProcessStack, ScribbleHeading } from "@/components/Sections";
import { topo } from "@/lib/art";
import { wallItems } from "@/lib/wall";
import { projects } from "@/content/projects";

const homeWall = wallItems(projects.filter((p) => p.tier === 1).concat(projects.filter((p) => p.tier === 2).slice(0, 3)));

export default function Home() {
  return (
    <>
      <main id="main">
        <section className="hero" data-hdr="light-bg">
          <Warp />
          <div className="hero__top">
            <h1 className="display hero__name" aria-label="Yuka Creates">
              <span className="ln"><span>Yuka</span></span>
              <span className="ln"><span>Creates</span></span>
            </h1>
            <p className="hero__blurb rv">Distinctive brand identities, sharp art direction and considered digital experiences — made to last.</p>
            <div className="badge" aria-hidden="true">
              <svg viewBox="0 0 120 120">
                <defs><path id="circ" d="M60 60m-50 0a50 50 0 1 1 100 0a50 50 0 1 1-100 0" /></defs>
                <text><textPath href="#circ" textLength="311" lengthAdjust="spacing">DESIGN WITH A POINT OF VIEW • BEAUTIFUL ERRORS • </textPath></text>
              </svg>
              <b>YC</b>
            </div>
          </div>
          <div className="meta rv">
            <div><Clock /><small>Brand + Art Direction</small></div>
            <div><small>Based in</small>Nairobi, Kenya</div>
            <div className="avail"><i /><span>Available for new projects</span></div>
          </div>
        </section>

        <ExpandPanel />

        <section className="about" data-hdr="light-bg">
          <div className="g12">
            <div className="about__side rv"><Art className="tile" type="blocks" pal="a" seed={11} label="Abstract geometric portrait tile" /></div>
            <div className="about__main">
              <p className="eyebrow rv">About YC Studio</p>
              <WordReveal text="We’re a multidisciplinary design practice shaping *brand* *identities,* art direction and *digital* *experiences* that help brands feel clear, *distinctive* and built to last." />
              <p className="small rv">Every project starts with the brief, not a template: understand the brand first, then shape how it shows up — from layout and typography to motion. An outcome of beautiful errors, edited until every detail is intentional.</p>
              <dl className="stats rv">
                <div><CountUp to={8} suffix="+" /><dd>Years of practice</dd></div>
                <div><CountUp to={projects.length} /><dd>Selected projects</dd></div>
                <div><CountUp to={4} /><dd>Disciplines</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <Marquee />

        <section className="works" data-hdr="dark">
          <div dangerouslySetInnerHTML={{ __html: topo(9) }} style={{ position: "absolute", inset: 0, pointerEvents: "none" }} aria-hidden="true" />
          <ScribbleHeading sub="Move across a card — the story surfaces through the liquid. Tap or click to open the project.">
            Selected <span className="ser amber">works</span>
          </ScribbleHeading>
          <div className="rule" />
          <ProjectWall items={homeWall} />
          <Link className="more" href="/work">All projects <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6" /></svg></Link>
        </section>

        <section className="services" data-hdr="light-bg">
          <h2 className="display huge rv" style={{ marginBottom: "clamp(30px,5vw,70px)" }}>Services</h2>
          <ServiceRows />
        </section>

        <section className="process" data-hdr="light-bg">
          <h2 className="display huge rv">Process</h2>
          <ProcessStack />
        </section>

        <section className="manifesto" data-hdr="light-bg">
          <Art className="tile rv" type="sunburst" pal="c" seed={5} label="Abstract sunburst graphic" />
          <blockquote className="rv">“An outcome of <em>beautiful</em> errors.”</blockquote>
          <cite className="rv">YC Studio<small>The studio’s guiding line</small></cite>
        </section>
      </main>
      <Endcap />
    </>
  );
}
