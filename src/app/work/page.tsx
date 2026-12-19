import type { Metadata } from "next";
import { ProjectWall } from "@/components/ProjectWall";
import { Endcap } from "@/components/Endcap";
import { ScribbleHeading } from "@/components/Sections";
import { topo } from "@/lib/art";
import { wallItems } from "@/lib/wall";
import { categories } from "@/content/projects";

export const metadata: Metadata = {
  title: "Selected Work",
  description: "Branding, campaign, UX/UI and print work by Yuka Gliday.",
};

export default function WorkPage() {
  return (
    <>
      <main id="main">
        <section className="works works--page" data-hdr="dark">
          <div dangerouslySetInnerHTML={{ __html: topo(9) }} style={{ position: "absolute", inset: 0, pointerEvents: "none" }} aria-hidden="true" />
          <ScribbleHeading sub="Filter by discipline, then move across a card — the story surfaces through the liquid.">
            All <span className="ser amber">work</span>
          </ScribbleHeading>
          <div className="rule" />
          <ProjectWall items={wallItems()} categories={categories} />
        </section>
      </main>
      <Endcap />
    </>
  );
}
