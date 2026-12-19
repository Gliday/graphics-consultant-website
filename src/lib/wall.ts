import { projects, projectImages, type Project } from "@/content/projects";
import type { WallItem } from "@/components/ProjectWall";

const AR = ["4/5", "1/1.1", "4/4.6", "4/5.3", "4/4.3", "4/5", "1/1.12", "4/4.7", "4/5.1"];

/* Which image to use as the resting emblem / the liquid reveal, when the default (largest) isn't the best. */
const PICK: Record<string, [number, number]> = {
  "shopzetu-redesign": [1, 2],
};

/* Project data -> wall cards, using the real optimised portfolio images. */
export function wallItems(list: Project[] = projects): WallItem[] {
  return list.flatMap((p, i) => {
    const imgs = projectImages(p.slug);
    if (!imgs.length) return [];
    return [{
      slug: p.slug, title: p.title, category: p.category, year: p.year, summary: p.summary,
      emblem: (imgs[PICK[p.slug]?.[0] ?? 0] ?? imgs[0]).src,
      reveal: (imgs[PICK[p.slug]?.[1] ?? 1] ?? imgs[0]).src,
      ar: AR[i % AR.length],
    }];
  });
}
