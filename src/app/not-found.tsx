import Link from "next/link";
import { Endcap } from "@/components/Endcap";
import { topo } from "@/lib/art";

export default function NotFound() {
  return (
    <>
      <main id="main">
        <section className="phero phero--dark" data-hdr="dark" style={{ minHeight: "88svh", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
          <div dangerouslySetInnerHTML={{ __html: topo(41) }} style={{ position: "absolute", inset: 0, pointerEvents: "none" }} aria-hidden="true" />
          <p className="eyebrow" style={{ color: "var(--amber)" }}>404</p>
          <h1 className="display" style={{ marginTop: 14 }}>This grid<br />has a <span className="ser amber">gap.</span></h1>
          <p style={{ color: "rgba(244,239,228,.78)" }}>The page you’re looking for doesn’t exist — or moved. Let’s get you back on track.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link className="pill pill--amber" href="/">Back home</Link>
            <Link className="pill" href="/work" style={{ color: "var(--bone)" }}>See the work</Link>
          </div>
        </section>
      </main>
      <Endcap cta={false} />
    </>
  );
}
