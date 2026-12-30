import { useLenis } from "lenis/react";
import { scrollWithinPage } from "@/hooks/use-smooth-scroll";
import { Link } from "@tanstack/react-router";
import { ArrowUp, Mail, Phone } from "@/components/icons";
import footerLogo from "@/assets/CrypTution Dark Mode SVG.svg";
import { brand } from "@/lib/content";
import { SignUpStrip } from "./SignUpStrip";
import { pageGroups } from "./pageGroups";

export function Footer({ showSignup = true }: { showSignup?: boolean }) {
  const lenis = useLenis();
  return (
    <>
      {showSignup && <SignUpStrip />}
      <footer
        id="footer"
        className="site-footer relative isolate overflow-hidden border-t border-white/10"
      >
        <div className="page-gutters pb-9 pt-14 md:pb-12 md:pt-20">
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-5 gap-y-9 md:flex md:justify-between md:gap-8"
          >
            {pageGroups.map(({ title, links }) => (
              <div key={title}>
                <h2 className="text-base font-semibold text-[#a9cbee]">
                  {title}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {links.map(({ label, to }) => (
                    <li key={to}>
                      <Link
                        to={to}
                        className="block text-sm leading-relaxed text-[#b2bfd0] transition-colors hover:text-white lg:text-[15px]"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="mt-12 flex flex-wrap items-end justify-between gap-7 lg:mt-20">
            <div>
              <Link to="/" className="inline-flex">
                <img src={footerLogo} alt="CrypTution" className="h-8 w-auto" />
              </Link>
              <p className="mt-2 max-w-sm text-sm leading-relaxed">
                {brand.footerTagline}
              </p>
              <p className="mt-2 text-xs">An ecosystem of {brand.parent}</p>
            </div>
            <div className="flex grow items-center justify-between gap-4 lg:grow-0 md:gap-10">
              <address className="flex flex-col gap-3 text-sm not-italic sm:flex-row sm:gap-6">
                <a
                  className="inline-flex items-center gap-2 hover:text-white"
                  href="mailto:hello@cryptution.com"
                >
                  <Mail width={18} height={18} />
                  hello@cryptution.com
                </a>
                <a
                  className="inline-flex items-center gap-2 hover:text-white"
                  href="tel:+918828296716"
                >
                  <Phone width={18} height={18} />
                  +91 88282 96716
                </a>
              </address>
              <button
                type="button"
                aria-label="Back to top"
                onClick={() => scrollWithinPage(lenis, 0)}
                className="grid size-11 shrink-0 place-items-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/15"
              >
                <ArrowUp width={20} height={20} />
              </button>
            </div>
          </div>
          <div className="mt-7 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-white/15 pt-6 text-xs leading-relaxed">
            <p>© {new Date().getFullYear()} CrypTution. All rights reserved.</p>
            <p>{brand.footerDisclaimer}</p>
            <p>Education-first · Performance-based certification</p>
          </div>
        </div>
      </footer>
    </>
  );
}
