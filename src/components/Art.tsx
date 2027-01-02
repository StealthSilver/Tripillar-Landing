import Image from "next/image";
import type { Scene } from "@/lib/site";

/**
 * Stills of the 3D objects, drawn by lib/objects.ts and lib/tower.ts and saved in public/3d.
 * Cards use these, so a page never runs more than two live objects.
 */
const sizes = {
  scene: { width: 880, height: 800 },
  tower: { width: 1040, height: 1240 },
  "404": { width: 1120, height: 1040 },
  monument: { width: 1040, height: 1200 },
  train: { width: 600, height: 640 },
  practice: { width: 600, height: 640 },
  hired: { width: 600, height: 640 },
  blocks: { width: 440, height: 500 },
};

export type ArtName = Scene | Exclude<keyof typeof sizes, "scene" | "blocks"> | `blocks-${number}-${string}`;

export function Art({ name, className = "", show = "20rem", eager = false }: { name: ArtName; className?: string; /** Widest it is shown */ show?: string; eager?: boolean }) {
  const { width, height } = name.startsWith("blocks") ? sizes.blocks : (sizes[name as keyof typeof sizes] ?? sizes.scene);
  return <Image src={`/3d/${name}.webp`} alt="" width={width} height={height} sizes={show} loading={eager ? "eager" : "lazy"} className={`object-contain ${className}`} />;
}
