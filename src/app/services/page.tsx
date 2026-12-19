import type { Metadata } from "next";
import { Endcap } from "@/components/Endcap";
import { ServiceRows, ProcessStack } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Services",
  description: "Branding, art direction, UX/UI and print design services offered by Yuka Gliday.",
};

export default function ServicesPage() {
  return (
    <>
      <main id="main">
        <section className="phero" data-hdr="light-bg">
          <h1 className="display">Serv<span className="ser">ices</span></h1>
          <p>Four disciplines, one point of view. Every project starts with a brief, not a template.</p>
        </section>
        <section className="services" data-hdr="light-bg" style={{ paddingTop: 0 }}>
          <ServiceRows />
          <p className="small rv" style={{ marginTop: "clamp(28px,4vw,56px)" }}>
            Rates depend on scope, so pricing is quoted per project rather than from a fixed card — <a href="/contact" style={{ textDecoration: "underline", textDecorationColor: "var(--amber)", textUnderlineOffset: 4 }}>request a quote</a> and I’ll come back with a clear estimate.
          </p>
        </section>
        <section className="process" data-hdr="light-bg">
          <h2 className="display huge rv">Process</h2>
          <ProcessStack />
        </section>
      </main>
      <Endcap />
    </>
  );
}
