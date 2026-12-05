import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

// Content is visible without JS; the hide-then-reveal styles apply only once
// html.js is set and the visitor has not asked for reduced motion (see styles.css).
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          el.dataset["in"] = "";
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={cn("reveal", className)}>
      {children}
    </div>
  );
}

export function RevealItem({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("reveal-item", className)}>{children}</div>;
}

export function SectionHeading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <Reveal className="max-w-2xl">
      <RevealItem>
        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-ring"><span className="h-px w-6 bg-ring" aria-hidden />{eyebrow}</p>
      </RevealItem>
      <RevealItem>
        <h2 className="mt-3 text-3xl font-semibold text-balance sm:text-5xl">{title}</h2>
      </RevealItem>
      {intro && (
        <RevealItem>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">{intro}</p>
        </RevealItem>
      )}
    </Reveal>
  );
}
