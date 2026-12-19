import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, projectImages, getProject } from "@/content/projects";
import { LivingCover } from "@/components/LivingCover";
import { Endcap } from "@/components/Endcap";
import { topo } from "@/lib/art";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const images = projectImages(slug);
  const cover = images[0];
  const gallery = images.slice(1);
  const index = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <main id="main">
        <header className="phero phero--dark" data-hdr="dark">
          <div dangerouslySetInnerHTML={{ __html: topo(index + 3) }} style={{ position: "absolute", inset: 0, pointerEvents: "none" }} aria-hidden="true" />
          <p className="eyebrow" style={{ color: "var(--amber)" }}>{project.category} · {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</p>
          <h1 className="display" style={{ fontSize: "clamp(40px,8vw,150px)", marginTop: 14 }}>{project.title}</h1>
          <p style={{ color: "rgba(244,239,228,.78)" }}>{project.summary}</p>
          <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-4 text-[11px] font-bold uppercase tracking-wider">
            <div><dt style={{ opacity: 0.5 }}>Client</dt><dd>{project.client}</dd></div>
            <div><dt style={{ opacity: 0.5 }}>Year</dt><dd>{project.year}</dd></div>
            {project.tools && <div><dt style={{ opacity: 0.5 }}>Tools</dt><dd>{project.tools.join(", ")}</dd></div>}
          </dl>
        </header>

        {cover && (
          <LivingCover images={[cover]} alt={`${project.title} — cover image`} priority sizes="100vw" className="aspect-[16/10] w-full sm:aspect-[16/8]" />
        )}

        {(project.challenge || project.approach) && (
          <section className="g12 px-[var(--pad)] py-[clamp(60px,9vw,150px)]" data-hdr="light-bg">
            {project.challenge && (
              <div className="rv col-span-12 md:col-span-5">
                <h2 className="eyebrow" style={{ opacity: 0.5 }}>Challenge</h2>
                <p className="mt-4 text-[clamp(17px,1.6vw,24px)] font-medium leading-snug tracking-tight">{project.challenge}</p>
              </div>
            )}
            {project.approach && (
              <div className="rv col-span-12 mt-10 md:col-span-5 md:col-start-8 md:mt-0">
                <h2 className="eyebrow" style={{ opacity: 0.5 }}>Approach</h2>
                <p className="mt-4 text-[clamp(17px,1.6vw,24px)] font-medium leading-snug tracking-tight">{project.approach}</p>
              </div>
            )}
          </section>
        )}

        {gallery.length > 0 && (
          <section className="px-[var(--pad)] pb-[clamp(50px,7vw,110px)]" data-hdr="light-bg">
            <div className="grid gap-[var(--pad)] sm:grid-cols-2">
              {gallery.map((img, i) => (
                <LivingCover key={img.src} images={[img]} alt={`${project.title} — detail ${i + 2}`} offset={i} sizes="(min-width: 640px) 50vw, 100vw" className="aspect-[4/3] rounded-[18px] bg-ink-soft" />
              ))}
            </div>
          </section>
        )}

        {project.outcome && (
          <section className="px-[var(--pad)] pb-[clamp(60px,9vw,150px)]" data-hdr="light-bg">
            <div className="rv max-w-[900px]">
              <h2 className="eyebrow" style={{ opacity: 0.5 }}>Outcome</h2>
              <p className="display mt-4" style={{ fontSize: "clamp(26px,3.6vw,60px)", textTransform: "none", lineHeight: 1.02 }}>{project.outcome}</p>
            </div>
          </section>
        )}

        <nav className="flex flex-col gap-6 border-t border-ink/15 px-[var(--pad)] py-12 sm:flex-row sm:items-center sm:justify-between" aria-label="More projects" data-hdr="light-bg">
          <Link href={`/work/${prev.slug}`} className="text-sm font-bold uppercase tracking-wider hover:text-amber">&larr; {prev.title}</Link>
          <Link href={`/work/${next.slug}`} className="text-sm font-bold uppercase tracking-wider hover:text-amber">{next.title} &rarr;</Link>
        </nav>
      </main>
      <Endcap />
    </>
  );
}
