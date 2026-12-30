import type { ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ChevronRight } from "@/components/icons";
import { pageGroups } from "./pageGroups";
import { Nav } from "./Nav";
import { Footer } from "./Footer";

function PageNavigation() {
  const path = useLocation({ select: (location) => location.pathname.replace(/\/$/, "") });
  const page = pageGroups.flatMap(({ links }) => [...links]).find(({ to }) => to === path);
  if (!page) return null;

  return (
    <nav aria-label="Breadcrumb" className="page-gutters flex items-center gap-2 bg-[var(--brand-bg-deep)] pt-5 pb-3 text-sm text-white">
      <Link to="/" className="text-[var(--brand-on-navy)] hover:underline">Home</Link>
      <ChevronRight aria-hidden="true" className="size-4 shrink-0 opacity-60" />
      <span aria-current="page">{page.label}</span>
    </nav>
  );
}

export function PageShell({
  children,
  showSignup = true,
}: {
  children: ReactNode;
  showSignup?: boolean;
}) {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <div className="inner-content pt-14 sm:pt-16">
        <PageNavigation />
        {children}
      </div>
      <Footer showSignup={showSignup} />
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
    <section className="inner-hero section-tone-1 relative isolate overflow-hidden">
      <div className="page-gutters">
        <p className="sr-only">
          <span className="text-accent/70">{eyebrow}</span>
        </p>
        <h1
          className="max-w-4xl text-balance font-display font-normal leading-[1.02] tracking-tight text-foreground"
          style={{ fontSize: "clamp(2.4rem, 5.6vw, 4.85rem)" }}
        >
          {title}
          {highlight && (
            <>
              {" "}
              <span className="text-accent">{highlight}</span>
            </>
          )}
        </h1>
        {subtitle && (
          <p className="mt-7 max-w-3xl text-base font-normal leading-relaxed text-muted-foreground md:text-lg">
            {subtitle}
          </p>
        )}
        {actions}
      </div>
    </section>
  );
}
