import { createFileRoute, Link } from "@tanstack/react-router";
import { site } from "@/config/site";
import { media } from "@/content/media";
import { Button } from "@/components/ui/button";
import { Card, CheckList, PageHero, Section } from "@/components/site/PageShell";
import { Reveal, RevealItem, SectionHeading } from "@/components/site/Reveal";
import { caseManagerDoes, caseManagerDoesNot, enterpriseSteps, invitationMustInclude, submissionChecklist } from "@/content/blueprint";

export const Route = createFileRoute("/businesses")({
  head: () => ({
    meta: [
      { title: `For businesses — ${site.name}` },
      { name: "description", content: "How enterprises refer unresolved customer or merchant disputes into an independent, voluntary settlement process." },
      { property: "og:title", content: `For businesses — ${site.name}` },
      { property: "og:description", content: "How enterprises refer unresolved customer or merchant disputes into an independent, voluntary settlement process." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <main id="main" className="animate-in fade-in duration-300">
      <PageHero image={media.enterprise} eyebrow="For businesses" title="An independent route after support has failed." intro="You fund the process so your customer or merchant does not have to. You do not control the outcome, the facilitator or the other side's choices." />
      <Section id="flow">
        <SectionHeading eyebrow="Enterprise flow" title="From referral to performed remedy." />
        <Reveal className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {enterpriseSteps.map((s, i) => (
            <RevealItem key={s.t}>
              <Card>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Step {i + 1} · {s.who}</p>
                <h3 className="mt-2 text-xl font-semibold">{s.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
              </Card>
            </RevealItem>
          ))}
        </Reveal>
      </Section>
      <Section id="submit" muted>
        <div className="grid gap-6 md:grid-cols-2">
          <Card><h2 className="text-2xl font-semibold">What you submit</h2><div className="mt-5"><CheckList items={submissionChecklist} /></div></Card>
          <Card><h2 className="text-2xl font-semibold">What every invitation must include</h2><div className="mt-5"><CheckList items={invitationMustInclude} /></div></Card>
        </div>
      </Section>
      <Section id="case-manager">
        <SectionHeading eyebrow="The case manager" title="Keeps cases moving. Never takes sides." />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Card><h3 className="text-lg font-semibold">Does</h3><div className="mt-4"><CheckList items={caseManagerDoes} /></div></Card>
          <Card className="bg-ink text-ink-foreground"><h3 className="text-lg font-semibold">Does not</h3><div className="mt-4"><CheckList items={caseManagerDoesNot} /></div></Card>
        </div>
        <Button asChild size="lg" className="mt-10 rounded-full active:scale-[0.97]"><Link to="/" hash="contact">Discuss a pilot</Link></Button>
      </Section>
    </main>
  );
}
