import Link from "next/link";
import { Art } from "./Art";
import { topo } from "@/lib/art";
import { site } from "@/content/site";

/* Notched amber frame that closes every page: call to action + footer. */
export function Endcap({ cta = true }: { cta?: boolean }) {
  return (
    <div className={"endcap" + (cta ? "" : " endcap--bare")} id="endcap" data-hdr="dark">
      <div className="endcap__in">
        <div dangerouslySetInnerHTML={{ __html: topo(23) }} style={{ position: "absolute", inset: 0, pointerEvents: "none" }} aria-hidden="true" />
        {cta && (
          <section className="cta" aria-label="Start a project">
            <p className="eyebrow rv"><i />Available for new projects</p>
            <h2 className="display rv">Let’s bring your vision to <span className="ser amber">life</span></h2>
            <Link className="pill pill--amber mag rv" href="/contact">Request a quote</Link>
          </section>
        )}
        <footer className="foot">
          <div className="foot__top">
            <div className="foot__mail">
              <span className="eyebrow">Get in touch</span>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
            <div className="foot__nav">
              <span style={{ opacity: 0.5 }}>Menu</span>
              {site.nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
            </div>
          </div>
          <div className="foot__mid">
            <p className="display foot__name">Yuka<br />Creates</p>
            <Art className="foot__tile" type="rings" pal="b" seed={8} label="Abstract concentric rings graphic" />
          </div>
          <div className="foot__bar">
            <span>© {new Date().getFullYear()} {site.name}</span>
            <div>
              {site.phones.map((p) => <a key={p.href} href={p.href}>{p.number}</a>)}
              <span>{site.location}</span>
            </div>
            <Link href="/">Back to top</Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
