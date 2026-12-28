import { Twitter, Linkedin, Youtube, Instagram } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { BrandLogo } from "@/components/BrandLogo";
import { brand } from "@/lib/content";
import { SignUpStrip } from "./SignUpStrip";

const cols: { title: string; links: { label: string; to: string }[] }[] = [
  {
    title: "Explore",
    links: [
      { label: "Home", to: "/" },
      { label: "Learning Tracks", to: "/learning-tracks" },
      { label: "Campus Programme", to: "/campus-programme" },
      { label: "For Professionals", to: "/for-professionals" },
      { label: "AI Learning", to: "/ai-learning" },
      { label: "Market Intelligence", to: "/market-intelligence" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Community", to: "/community" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Disclaimer", to: "/legal/disclaimer" },
      { label: "Privacy Policy", to: "/legal/privacy" },
      { label: "Refund & Cancellation Policy", to: "/legal/refund-cancellation" },
      { label: "Terms & Conditions", to: "/legal/terms" },
    ],
  },
];

export function Footer() {
  return (
    <>
      <SignUpStrip />
      <footer className="section-tone-1 border-t border-border">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_2fr]">
            <div>
              <Link to="/" className="inline-flex items-center">
                <BrandLogo className="h-8 w-auto max-w-[180px]" />
              </Link>
              <p className="mt-5 max-w-sm text-sm text-muted-foreground">{brand.footerTagline}</p>
              <p className="mt-2 text-xs text-muted-foreground">An ecosystem of {brand.parent}</p>
              <div className="mt-6 flex gap-3 text-muted-foreground">
                {[Linkedin, Instagram, Youtube, Twitter].map((I, i) => (
                  <a
                    key={i}
                    href="#"
                    aria-label="Social link"
                    className="grid h-9 w-9 place-items-center rounded-lg border border-border transition-colors hover:border-accent/40 hover:text-foreground"
                  >
                    <I className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              {cols.map((c) => (
                <div key={c.title}>
                  <p className="text-xs font-normal uppercase tracking-[0.16em] text-foreground">{c.title}</p>
                  <ul className="mt-4 space-y-3">
                    {c.links.map((l) => (
                      <li key={l.to}>
                        <Link to={l.to} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-14 space-y-4 border-t border-border pt-8">
            <p className="text-xs leading-relaxed text-muted-foreground">{brand.footerDisclaimer}</p>
            <div className="flex flex-col items-start justify-between gap-4 text-xs text-muted-foreground sm:flex-row">
              <p>© {new Date().getFullYear()} CrypTution. All rights reserved.</p>
              <p>Education-first · Performance-based certification</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
