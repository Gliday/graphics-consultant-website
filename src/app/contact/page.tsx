import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Endcap } from "@/components/Endcap";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch to start a project with Yuka Gliday.",
};

export default function ContactPage() {
  return (
    <>
      <main id="main">
        <section className="phero" data-hdr="light-bg">
          <h1 className="display">Let’s <span className="ser">talk</span></h1>
          <p>Tell me a bit about your project and I’ll get back to you with next steps and a clear quote.</p>
        </section>
        <section className="g12 px-[var(--pad)] pb-[clamp(60px,8vw,120px)]" data-hdr="light-bg">
          <dl className="rv col-span-12 space-y-6 lg:col-span-4">
            <div><dt className="eyebrow" style={{ opacity: 0.5 }}>Email</dt><dd className="mt-1 text-xl font-bold tracking-tight"><a href={`mailto:${site.email}`} className="hover:text-amber">{site.email}</a></dd></div>
            <div>
              <dt className="eyebrow" style={{ opacity: 0.5 }}>Phone</dt>
              {site.phones.map((p) => <dd key={p.href} className="mt-1 text-xl font-bold tracking-tight"><a href={p.href} className="hover:text-amber">{p.number}</a></dd>)}
            </div>
            <div><dt className="eyebrow" style={{ opacity: 0.5 }}>Based in</dt><dd className="mt-1 text-xl font-bold tracking-tight">{site.location}</dd></div>
          </dl>
          <div className="rv col-span-12 mt-12 lg:col-span-7 lg:col-start-6 lg:mt-0"><ContactForm /></div>
        </section>
      </main>
      <Endcap cta={false} />
    </>
  );
}
