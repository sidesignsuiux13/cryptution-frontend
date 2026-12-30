import { StageMark } from "./StageMark";
import type { ReactNode } from "react";
import { CheckCircle2 } from "@/components/icons";
export const wrap = "page-gutters";
export const heading =
  "font-display text-balance text-4xl tracking-tight md:text-5xl";
export const copy = "leading-relaxed text-muted-foreground";
export const action =
  "btn-primary inline-flex items-center justify-center gap-3 text-sm";
export function CourseHero({
  image,
  title,
  tagline,
  description,
  children,
}: {
  image: string;
  title: string;
  tagline: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-[#061a34] text-white">
      <img
        alt=""
        src={image}
        fetchPriority="high"
        className="absolute inset-x-0 top-0 -z-20 h-72 w-full object-cover object-right md:h-full"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,transparent_5rem,#061a34_18rem)] md:bg-[linear-gradient(90deg,#061a34_5%,rgba(6,26,52,.95)_33%,rgba(6,26,52,.73)_54%,transparent_85%)]" />
      <div className={wrap}>
        <div className="pb-14 pt-52 md:w-[61%] md:py-24 lg:py-28">
          <h1 className="text-balance font-display text-[clamp(2.5rem,5vw,4.9rem)] leading-[1.04] tracking-tight">
            {title}
          </h1>
          <p className="mt-5 text-balance text-2xl font-medium tracking-tight text-[var(--brand-on-navy)] md:text-3xl">
            {tagline}
          </p>
          <p className="mt-6 max-w-xl leading-relaxed text-blue-50 md:text-lg">
            {description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">{children}</div>
        </div>
      </div>
    </section>
  );
}
export function Steps({
  items,
  course = false,
}: {
  items: string[][];
  course?: boolean;
}) {
  return (
    <ol className="mt-10 grid gap-6 lg:grid-cols-3">
      {items.map(([title, text], i) => (
        <li key={title} className="glass-card p-7">
          <StageMark index={i} course={course} />
          <h3 className="mb-4 mt-6 text-2xl font-medium tracking-tight">
            {title}
          </h3>
          <p className={copy}>{text}</p>
        </li>
      ))}
    </ol>
  );
}
export function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-4">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed">
          <CheckCircle2
            aria-hidden
            width={20} height={20}
            className="mt-1 shrink-0 text-accent"
          />
          {item}
        </li>
      ))}
    </ul>
  );
}
