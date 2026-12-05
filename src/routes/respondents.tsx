import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/config/site";
import { media } from "@/content/media";
import { Card, CheckList, PageHero, Section } from "@/components/site/PageShell";
import { Reveal, RevealItem, SectionHeading } from "@/components/site/Reveal";
import { respondentQuestions, respondentRights } from "@/content/blueprint";

export const Route = createFileRoute("/respondents")({
  head: () => ({
    meta: [
      { title: `If you were invited — ${site.name}` },
      { name: "description", content: "Received an invitation? Who started it, who pays, why you were contacted and how to decline." },
      { property: "og:title", content: `If you were invited — ${site.name}` },
      { property: "og:description", content: "Received an invitation? Who started it, who pays, why you were contacted and how to decline." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <main id="main" className="animate-in fade-in duration-300">
      <PageHero image={media.letter} eyebrow="If you were invited" title="You were invited. You are not obliged." intro="Taking part is your choice. Here is what the invitation tells you, and what stays in your control." />
      <Section id="questions">
        <SectionHeading eyebrow="Your first questions" title="Answered before anything else." />
        <Reveal className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {respondentQuestions.map((q) => (
            <RevealItem key={q.q}><Card><h3 className="text-lg font-semibold">{q.q}</h3><p className="mt-2 text-sm text-muted-foreground">{q.a}</p></Card></RevealItem>
          ))}
        </Reveal>
      </Section>
      <Section id="rights" muted>
        <div className="rounded-3xl bg-ink p-8 text-ink-foreground sm:p-10">
          <h2 className="text-2xl font-semibold">Your rights in this process</h2>
          <div className="mt-6 max-w-prose"><CheckList items={respondentRights} /></div>
        </div>
      </Section>
    </main>
  );
}
