import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";

const links: { label: string; to: string }[] = [
  { label: "About", to: "/about" },
  { label: "Learning Tracks", to: "/learning-tracks" },
  { label: "Campus Programme", to: "/campus-programme" },
  { label: "For Professionals", to: "/for-professionals" },
  { label: "AI Learning", to: "/ai-learning" },
  { label: "Market Intelligence", to: "/market-intelligence" },
  { label: "Community", to: "/community" },
  { label: "Contact", to: "/contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1280) setOpen(false);
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 xl:bg-background/60 xl:backdrop-blur-xl">
        <nav className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6">
          <Link to="/" className="flex min-w-0 items-center" onClick={closeMenu}>
            <BrandLogo className="h-7 w-auto max-w-[148px] sm:h-8 sm:max-w-[170px]" />
          </Link>

          <ul className="hidden items-center gap-4 whitespace-nowrap xl:flex">
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  activeOptions={{ exact: l.to === "/" }}
                  activeProps={{ className: "text-foreground" }}
                  inactiveProps={{ className: "text-muted-foreground" }}
                  className="text-sm transition-colors hover:text-foreground"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <a
              href="https://seekho.cryptution.com// "
              onClick={closeMenu}
              className="hidden rounded-lg px-4 py-2 text-sm font-normal text-primary-foreground transition-transform hover:scale-[1.03] sm:inline-flex"
              style={{ background: "var(--gradient-cta)", boxShadow: "var(--shadow-cta)" }}
            >
              Login
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((prev) => !prev)}
              className="grid h-9 w-9 place-items-center rounded-lg border border-border text-foreground transition-colors hover:border-accent/40 xl:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {open ? (
        <button
          type="button"
          aria-label="Close menu overlay"
          className="fixed inset-0 z-40 bg-black/50 xl:hidden"
          onClick={closeMenu}
        />
      ) : null}

      <div
        className={cn(
          "fixed inset-x-0 top-14 z-[60] border-b border-border bg-background shadow-lg transition-[opacity,visibility,transform] duration-200 sm:top-16 xl:hidden",
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0 pointer-events-none",
        )}
        aria-hidden={!open}
      >
        <ul className="mx-auto flex max-h-[calc(100dvh-3.5rem)] max-w-7xl flex-col gap-1 overflow-y-auto overscroll-contain px-4 py-4 sm:max-h-[calc(100dvh-4rem)] sm:px-6">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                onClick={closeMenu}
                activeOptions={{ exact: l.to === "/" }}
                activeProps={{ className: "bg-accent/10 text-foreground" }}
                inactiveProps={{ className: "text-muted-foreground" }}
                className="block rounded-lg px-3 py-3 text-base transition-colors hover:bg-accent/5 hover:text-foreground"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li className="mt-2 border-t border-border pt-3 sm:hidden">
            <a
              href="https://seekho.cryptution.com// "
              onClick={closeMenu}
              className="btn-primary hover:btn-primary-hover flex w-full items-center justify-center text-sm"
            >
              Login
            </a>
          </li>
        </ul>
      </div>
    </>
  );
}
