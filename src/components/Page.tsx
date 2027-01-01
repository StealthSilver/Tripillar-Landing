import { ViewTransition } from "react";

/** Wraps every page, so the old one fades out and the new one rises in when you follow a link. The timing is in globals.css. */
export function Page({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <main className={className}>{children}</main>
    </ViewTransition>
  );
}
