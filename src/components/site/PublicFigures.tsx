import { publicFigures } from "@/content/blueprint";
import { Reveal, RevealItem, SectionHeading } from "./Reveal";
import { Section } from "./PageShell";

export function PublicFigures({ limit }: { limit?: number }) {
  const list = limit ? publicFigures.slice(0, limit) : publicFigures;
  return (
    <Section id="figures">
      <SectionHeading eyebrow="Public figures" title="The scale of unresolved disputes in India." intro="Official figures, each with its source and period. They cover different groups, dates and definitions, so they must not be added together. They are not our results." />
      <Reveal className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((f) => (
          <RevealItem key={f.label}>
            <figure className="card-lift flex h-full flex-col rounded-3xl border bg-card p-6 shadow-soft">
              <p className="font-display text-3xl font-semibold">{f.value}</p>
              <p className="mt-2 grow">{f.label}</p>
              <figcaption className="mt-4 border-t pt-3 text-xs text-muted-foreground">
                <span className="block font-medium text-foreground">{f.source}</span>{f.period}
              </figcaption>
            </figure>
          </RevealItem>
        ))}
      </Reveal>
      <p className="mt-6 text-xs text-muted-foreground">Compiled in a research blueprint, verified revision 30 Sep 2026. Figures show the need for help, not a market size or our performance.</p>
    </Section>
  );
}
