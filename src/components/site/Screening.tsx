import { ArrowRight, Ban, Gavel, Landmark, Users, MessagesSquare } from "lucide-react";
import { screeningInputs, screeningRoutes, closureLabels } from "@/content/blueprint";
import { Reveal, RevealItem, SectionHeading } from "./Reveal";
import { Card, CheckList, Section } from "./PageShell";
import { cn } from "@/lib/utils";

const icons = { direct: MessagesSquare, assisted: Users, public: Landmark, lawyer: Gavel, excluded: Ban } as const;

export function ScreeningRoutes() {
  return (
    <Section id="routes" muted>
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionHeading eyebrow="Screening" title="Five possible outcomes." intro="Before any fee or notice, we check which route fits. A person reviews unclear cases — never an AI alone." />
          <div className="mt-8 rounded-3xl border bg-card p-6">
            <p className="font-semibold">What we ask first</p>
            <div className="mt-4 text-sm"><CheckList items={screeningInputs} /></div>
          </div>
        </div>
        <Reveal className="grid gap-3 md:col-span-8">
          {screeningRoutes.map((r, i) => {
            const Icon = icons[r.id];
            return (
              <RevealItem key={r.id}>
                <Card className="flex gap-5">
                  <span className={cn("flex size-11 shrink-0 items-center justify-center rounded-2xl", r.tone === "go" ? "bg-accent text-accent-foreground" : r.tone === "redirect" ? "bg-secondary text-foreground" : "bg-ink text-ink-foreground")}>
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Outcome {i + 1}</p>
                    <h3 className="mt-1 text-xl font-semibold">{r.label}</h3>
                    <p className="mt-1 text-muted-foreground">{r.d}</p>
                  </div>
                </Card>
              </RevealItem>
            );
          })}
          <p className="flex items-center gap-2 text-sm text-muted-foreground"><ArrowRight className="size-4" aria-hidden />Example rules only.</p>
        </Reveal>
      </div>
    </Section>
  );
}

export function ClosureLabels() {
  return (
    <Section id="closure">
      <SectionHeading eyebrow="How cases close" title="“Closed” is not “resolved”." intro="Every case ends with a precise label. Signed terms are not counted as done until the remedy actually happens." />
      <Reveal className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {closureLabels.map((c) => (
          <RevealItem key={c.label}>
            <Card>
              <h3 className="text-lg font-semibold">{c.label}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.d}</p>
            </Card>
          </RevealItem>
        ))}
      </Reveal>
    </Section>
  );
}

