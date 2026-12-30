import { useLenis } from "lenis/react";
import { scrollWithinPage } from "@/hooks/use-smooth-scroll";
import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { motion, MotionConfig, LayoutGroup } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  GraduationCap,
  Building2,
  BookOpen,
  Library,
  MonitorPlay,
  BrainCircuit,
  ChartCandlestick,
  Landmark,
  Compass,
  CircleHelp,
  type SiteIcon,
} from "@/components/icons";
import { BrandLogo } from "@/components/BrandLogo";

import { cn } from "@/lib/utils";

type Destination = {
  label: string;
  to: string;
  hash?: string;
  description: string;
  icon: SiteIcon;
};
type Entry =
  { label: string; items: Destination[] } | { label: string; to: string };
const entries: Entry[] = [
  {
    label: "Learn",
    items: [
      {
        label: "Learning Tracks",
        to: "/learning-tracks",
        description: "Compare certification pathways",
        icon: BookOpen,
      },
      {
        label: "LMS",
        to: "/lms",
        description: "Learn, practise and get certified",
        icon: MonitorPlay,
      },
      {
        label: "CryptoPedia",
        to: "/cryptopedia",
        description: "Short courses on individual topics",
        icon: Library,
      },
      {
        label: "AI Learning",
        to: "/ai-learning",
        description: "Get guidance tailored to your progress",
        icon: BrainCircuit,
      },
      {
        label: "Market Intelligence",
        to: "/market-intelligence",
        description: "Explore live charts and market context",
        icon: ChartCandlestick,
      },
    ],
  },
  {
    label: "For Institutions",
    items: [
      {
        label: "Campus Programme",
        to: "/campus-programme",
        description: "For colleges and universities",
        icon: GraduationCap,
      },
      {
        label: "For Professionals",
        to: "/for-professionals",
        description: "For advisors, firms and family offices",
        icon: Building2,
      },
    ],
  },
  { label: "Community", to: "/community" },
  {
    label: "About",
    items: [
      {
        label: "About CrypTution",
        to: "/about",
        description: "Our mission, values and approach",
        icon: Landmark,
      },
      {
        label: "Why CrypTution",
        to: "/",
        hash: "why-cryptution",
        description: "Our approach to crypto education",
        icon: Compass,
      },
      {
        label: "FAQs",
        to: "/",
        hash: "faq",
        description: "Find answers by topic",
        icon: CircleHelp,
      },
    ],
  },
  { label: "Contact", to: "/contact" },
];
const glide = {
  type: "spring",
  stiffness: 440,
  damping: 38,
  mass: 0.85,
} as const;
const register = "https://seekho.cryptution.com/register";
const login = "https://seekho.cryptution.com/login";

function Options({
  items,
  close,
}: {
  items: Destination[];
  close: () => void;
}) {
  const lenis = useLenis();
  const onHome = useLocation({ select: (location) => location.pathname === "/" });
  const [highlight, setHighlight] = useState<string | null>(null);
  return (
    <ul
      onPointerLeave={() => setHighlight(null)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setHighlight(null);
      }}
    >
      {items.map(({ label, to, hash, description, icon: Icon }) => (
        <li
          key={label}
          className="relative isolate"
          onPointerEnter={(e) => {
            if (e.pointerType !== "touch") setHighlight(label);
          }}
          onFocus={() => setHighlight(label)}
        >
          {highlight === label && (
            <motion.span
              aria-hidden
              layoutId={"option-" + items[0].to}
              transition={glide}
              className="pointer-events-none absolute inset-0 -z-10 rounded-xl bg-accent/15 ring-1 ring-inset ring-accent/20"
            />
          )}
          <Link
            to={to}
            hash={hash}
            hashScrollIntoView={hash ? (onHome ? false : { behavior: "instant" }) : undefined}
            resetScroll={!hash || !onHome}
            activeOptions={{ exact: true, includeHash: true }}
            onClick={(event) => {
              close();
              if (!hash || !onHome || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              // Avoid reapplying the instant jump saved on arrival from an inner page.
              if (window.location.hash === `#${hash}`) event.preventDefault();
              const target = document.getElementById(hash);
              if (target) scrollWithinPage(lenis, target);
            }}
            className="nav-option group flex items-center gap-3 rounded-xl p-3 transition-colors [&.active]:text-accent"
          >
            <span className="nav-symbol grid size-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent ring-1 ring-inset ring-accent/15">
              <Icon width={22} height={22} />
            </span>
            <span className="flex-1">
              <span className="block text-sm font-semibold">{label}</span>
              <span className="mt-0.5 block text-xs leading-5 text-muted-foreground">
                {description}
              </span>
            </span>
            <ArrowUpRight
              width={23} height={23}
              aria-hidden
              className="nav-launch shrink-0 text-accent"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Nav() {
  const [mobile, setMobile] = useState(false);
  const [group, setGroup] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [expanded, setExpanded] = useState<number | null>(null);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const location = useLocation();
  const cancel = useCallback(() => {
    window.clearTimeout(timer.current);
  }, []);
  const close = useCallback(() => {
    cancel();
    setGroup(null);
    setHover(null);
    setMobile(false);
    setExpanded(null);
  }, [cancel]);
  function leave() {
    cancel();
    timer.current = window.setTimeout(() => {
      setGroup(null);
      setHover(null);
    }, 155);
  }
  useEffect(() => {
    const outside = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) close();
    };
    const breakpoint = window.matchMedia("(min-width: 1024px)");
    breakpoint.addEventListener("change", close);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      cancel();
      breakpoint.removeEventListener("change", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [cancel, close]);
  useEffect(() => {
    if (!mobile) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobile]);
  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup id="site-nav">
        {mobile && (
          <div
            aria-hidden
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            onClick={close}
          />
        )}
        <header
          ref={header}
          className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 backdrop-blur-xl lg:bg-background/85"
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              if (mobile) toggle.current?.focus();
              else if (group !== null)
                header.current
                  ?.querySelector<HTMLButtonElement>("#trigger-" + group)
                  ?.focus();
              close();
            }
          }}
        >
          <nav
            aria-label="Main"
            className="page-gutters flex h-14 items-center justify-between gap-3 sm:h-16"
          >
            <Link to="/" onClick={close} className="flex min-w-0">
              <BrandLogo className="h-7 w-auto max-w-[148px] sm:h-8 sm:max-w-[170px]" />
            </Link>
            <ul
              className="hidden h-full items-center gap-1 lg:flex xl:gap-2"
              onPointerLeave={leave}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) close();
              }}
            >
              {entries.map((entry, i) => {
                const dropdown = "items" in entry;
                const active = dropdown
                  ? entry.items.some(
                      (item) =>
                        item.to === location.pathname &&
                        (!item.hash || item.hash === location.hash),
                    )
                  : entry.to === location.pathname;
                const show = group === i;
                const style = cn(
                  "relative flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full px-2 min-[1120px]:px-3 xl:px-4 text-sm font-medium transition-colors",
                  hover === i || show || active
                    ? "text-foreground"
                    : "text-muted-foreground",
                );
                return (
                  <li
                    key={entry.label}
                    className="relative flex h-full items-center"
                    onPointerEnter={(e) => {
                      if (e.pointerType !== "mouse") return;
                      cancel();
                      setHover(i);
                      if (dropdown) setGroup(i);
                      else
                        timer.current = window.setTimeout(
                          () => setGroup(null),
                          220,
                        );
                    }}
                    onPointerMove={(e) => {
                      if (dropdown && e.pointerType === "mouse") cancel();
                    }}
                  >
                    {hover === i && (
                      <motion.span
                        layoutId="nav-pill"
                        transition={glide}
                        className="pointer-events-none absolute inset-x-0 h-10 rounded-full bg-accent/10 ring-1 ring-inset ring-accent/15"
                      />
                    )}
                    {dropdown ? (
                      <button
                        id={"trigger-" + i}
                        type="button"
                        className={style}
                        aria-expanded={show}
                        aria-controls={show ? "panel-" + i : undefined}
                        onFocus={() => {
                          if (group !== i) {
                            setGroup(null);
                            setHover(null);
                          }
                        }}
                        onClick={(e) => {
                          cancel();
                          const next =
                            show &&
                            (e.detail === 0 ||
                              (e.nativeEvent as PointerEvent).pointerType ===
                                "touch")
                              ? null
                              : i;
                          setGroup(next);
                          setHover(next);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "ArrowDown") {
                            e.preventDefault();
                            cancel();
                            setGroup(i);
                            setHover(i);
                            requestAnimationFrame(() =>
                              document
                                .querySelector<HTMLElement>(
                                  "#panel-" + i + " a",
                                )
                                ?.focus(),
                            );
                          }
                        }}
                      >
                        {entry.label}
                        <ChevronDown
                          width={14} height={14}
                          className={cn(
                            "transition-transform duration-300",
                            show && "rotate-180 text-accent",
                          )}
                        />
                      </button>
                    ) : (
                      <Link
                        className={style}
                        to={entry.to}
                        onFocus={() => {
                          setGroup(null);
                          setHover(i);
                        }}
                        onClick={close}
                      >
                        {entry.label}
                      </Link>
                    )}
                    {dropdown && show && (
                      <div
                        id={"panel-" + i}
                        className="absolute left-1/2 top-full w-[370px] -translate-x-1/2 pt-2"
                        onPointerEnter={cancel}
                      >
                        <motion.div
                          layoutId="nav-surface"
                          transition={glide}
                          style={{ borderRadius: 20 }}
                          className="isolate max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain border border-border bg-background p-2 shadow-[0_24px_60px_-16px_rgba(0,12,36,0.48)]"
                        >
                          <motion.div layout="position" transition={glide}>
                            <Options items={entry.items} close={close} />
                          </motion.div>
                        </motion.div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <a
                href={login}
                className="btn-ghost nav-action hidden sm:inline-flex"
              >
                Login
              </a>
              <a href={register} className="btn-primary nav-action inline-flex">
                Register
              </a>
              <button
                ref={toggle}
                type="button"
                aria-label={mobile ? "Close menu" : "Open menu"}
                aria-expanded={mobile}
                aria-controls="mobile-navigation"
                onClick={() => (mobile ? close() : setMobile(true))}
                className="grid size-9 place-items-center rounded-lg border border-border lg:hidden"
              >
                {mobile ? <X width={20} height={20} /> : <Menu width={20} height={20} />}
              </button>
            </div>
          </nav>
          <div
            id="mobile-navigation"
            inert={!mobile}
            className={cn(
              "absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-b border-border bg-background page-gutters py-4 shadow-xl transition-all duration-200 motion-reduce:transition-none lg:hidden",
              mobile
                ? "visible translate-y-0 opacity-100"
                : "invisible -translate-y-2 opacity-0",
            )}
          >
            <ul className="divide-y divide-border">
              {entries.map((entry, i) => (
                <li key={entry.label}>
                  {"items" in entry ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={expanded === i}
                        aria-controls={"mobile-group-" + i}
                        onClick={() => setExpanded(expanded === i ? null : i)}
                        className="flex w-full items-center justify-between px-3 py-4 font-medium"
                      >
                        {entry.label}
                        <ChevronDown
                          width={17} height={17}
                          className={cn(
                            "transition-transform",
                            expanded === i && "rotate-180 text-accent",
                          )}
                        />
                      </button>
                      <div
                        id={"mobile-group-" + i}
                        inert={expanded !== i}
                        className={cn(
                          "grid transition-[grid-template-rows] motion-reduce:transition-none",
                          expanded === i
                            ? "grid-rows-[1fr]"
                            : "grid-rows-[0fr]",
                        )}
                      >
                        <div className="overflow-hidden">
                          <Options items={entry.items} close={close} />
                        </div>
                      </div>
                    </>
                  ) : (
                    <Link
                      to={entry.to}
                      onClick={close}
                      className="block px-3 py-4 font-medium"
                    >
                      {entry.label}
                    </Link>
                  )}
                </li>
              ))}
              <li className="pt-4 sm:hidden">
                <a href={login} className="btn-ghost block text-center">
                  Login
                </a>
              </li>
            </ul>
          </div>
        </header>
      </LayoutGroup>
    </MotionConfig>
  );
}
