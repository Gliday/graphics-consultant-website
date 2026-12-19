import { makeArt } from "@/lib/art";

/* Server-rendered generative artwork. Pass `label` for meaningful graphics; omit for decoration. */
export function Art({
  type, pal, seed, className = "", label,
}: { type: string; pal: string; seed: number; className?: string; label?: string }) {
  return (
    <div
      className={`art ${className}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      dangerouslySetInnerHTML={{ __html: makeArt(type, pal, seed) }}
    />
  );
}
