import type { ReactNode } from "react";
import { Reveal, RevealItem } from "./Reveal";
import { MediaSlot } from "./MediaSlot";
import type { MediaEntry } from "@/content/media";

export function PageHero({ eyebrow, title, intro, image }: { eyebrow: string; title: string; intro: string; image?: MediaEntry }) {
  return (
    <section className="relative overflow-hidden pt-28 pb-10 sm:pt-44 sm:pb-12">
      <div className="mesh-bg pointer-events-none absolute -inset-20 -z-10 opacity-70" aria-hidden />
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-12">
      <Reveal className="lg:col-span-7">
        <RevealItem><p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">{eyebrow}</p></RevealItem>
        <RevealItem><h1 className="mt-3 max-w-3xl text-3xl font-semibold sm:text-5xl">{title}</h1></RevealItem>
        <RevealItem><p className="mt-5 max-w-2xl text-lg text-muted-foreground">{intro}</p></RevealItem>
      </Reveal>
      {image && <MediaSlot className="img-zoom lg:col-span-5 overflow-hidden rounded-3xl shadow-elevated ring-1 ring-border" type="image" aspectRatio="3 / 2" priority sizes="(min-width: 1024px) 40vw, 100vw" {...image} />}
      </div>
    </section>
  );
}

export function Section({ id, children, muted }: { id?: string; children: ReactNode; muted?: boolean }) {
  return (
    <section id={id} className={muted ? "bg-secondary/60 py-20" : "py-20"}>
      <div className="mx-auto max-w-6xl px-5">{children}</div>
    </section>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`h-full card-lift rounded-3xl border bg-card/80 p-6 shadow-soft backdrop-blur-sm ${className}`}>{children}</div>;
}

export function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i} className="flex gap-3"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden /><span>{i}</span></li>
      ))}
    </ul>
  );
}
