import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SectionHeading } from "./Reveal";

export const faqs = [
  { q: "Is this legal advice?", a: "No. We run a settlement process. We do not advise either side on the law or tell anyone what to do. Speak to your own lawyer for advice." },
  { q: "Does the other party have to take part?", a: "No. Participation is voluntary. We send a clear invitation, but we cannot guarantee the other party will reply or agree." },
  { q: "Who decides the outcome?", a: "The two parties do. A facilitator can help you talk, but does not decide who is right or impose a result." },
  { q: "Will I lose my right to go to court?", a: "No. Taking part does not stop you or the other party using a court, ombudsman, consumer commission or other legal route." },
  { q: "What is a facilitator?", a: "An independent person who helps both sides communicate and explore options. Formal mediation, where needed, is done through an established neutral or institution." },
];

export function Faq() {
  return (
    <section id="faq" className="py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-12">
        <div className="md:col-span-4"><SectionHeading eyebrow="FAQ" title="Straight answers." /></div>
        <Accordion type="single" collapsible className="md:col-span-8">
          {faqs.map((f) => (
            <AccordionItem key={f.q} value={f.q}>
              <AccordionTrigger className="text-left text-base">{f.q}</AccordionTrigger>
              <AccordionContent className="max-w-prose text-base text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

