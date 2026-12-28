import type { ReactNode } from "react";
import { PageShell, PageHero } from "./PageShell";

export function LegalPage({
  eyebrow,
  title,
  highlight,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <PageShell>
      <PageHero eyebrow={eyebrow} title={title} highlight={highlight} subtitle={`Last updated: ${updated}`} />
      <section className="section-tone-white relative overflow-hidden">
        <article className="mx-auto max-w-3xl space-y-6 px-6 text-base font-normal leading-relaxed text-muted-foreground md:px-10 [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-normal [&_h2]:text-foreground [&_h2:first-of-type]:mt-0 [&_h3]:mt-8 [&_h3]:font-display [&_h3]:text-lg [&_h3]:font-normal [&_h3]:text-foreground [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_ol_ol]:mt-2 [&_ol_ol]:list-[lower-alpha] [&_p]:text-base [&_p]:font-normal [&_p]:leading-relaxed [&_p]:text-muted-foreground [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
          {children}
        </article>
      </section>
    </PageShell>
  );
}