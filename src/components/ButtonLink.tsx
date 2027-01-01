import Link from "next/link";
import { ArrowRight } from "./icons";

/** The site's one main button: dark, with an arrow that moves on hover. */
export function ButtonLink({ href, className = "", children }: { href: string; className?: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={`btn btn-ink group gap-2.5 ${className}`}>
      {children}
      <ArrowRight className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
    </Link>
  );
}
