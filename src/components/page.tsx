import type { ReactNode } from "react";

/** Shared heading and text styles for the content pages. */
export function Page({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article>
      <h1 className="text-2xl">{title}</h1>
      <div className="mt-4 space-y-4 text-muted [&>p]:max-w-prose">{children}</div>
    </article>
  );
}
