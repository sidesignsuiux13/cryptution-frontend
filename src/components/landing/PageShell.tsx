import type { ReactNode } from "react";
import { Nav } from "./Nav";
import { Footer } from "./Footer";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <div className="pt-16">{children}</div>
      <Footer />
    </main>
  );
}

export function PageHero({
  eyebrow,
  title,
  highlight,
  subtitle,
  actions,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  actions?: ReactNode;
}) {
  return (
    <section className="section-tone-1 relative overflow-hidden px-6 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <p className="section-label">
          <span className="text-accent/70">{eyebrow}</span>
        </p>
        <h1
          className="mt-6 max-w-4xl font-display font-normal leading-[1.02] tracking-tight text-foreground"
          style={{ fontSize: "clamp(2.75rem, 7vw, 5.5rem)" }}
        >
          {title}
          {highlight && <> <span style={{ color: "#4A9FFF" }}>{highlight}</span></>}
        </h1>
        {subtitle && (
          <p className="mt-7 max-w-2xl text-base font-normal leading-relaxed text-muted-foreground md:text-lg">
            {subtitle}
          </p>
        )}
        {actions}
      </div>
    </section>
  );
}