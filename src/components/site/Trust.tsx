import { HandHeart, Scale, ShieldCheck, Landmark, Eye } from "lucide-react";
import { Reveal, RevealItem, SectionHeading } from "./Reveal";
import { cn } from "@/lib/utils";
import { MediaSlot } from "./MediaSlot";
import { media } from "@/content/media";

const items = [
  { icon: HandHeart, t: "Voluntary", d: "No one has to join or stay. Either side can leave at any point.", span: "md:col-span-7" },
  { icon: Scale, t: "Neutral", d: "Facilitators help both sides talk. They do not decide who is right.", span: "md:col-span-5" },
  { icon: Eye, t: "Transparent", d: "Both parties see the same steps, rules and timelines.", span: "md:col-span-4" },
  { icon: ShieldCheck, t: "Careful with data", d: "Case files are shared only with the parties and the facilitator. [PLACEHOLDER: data policy]", span: "md:col-span-4" },
  { icon: Landmark, t: "Your legal rights stay", d: "Taking part never stops anyone going to a court, ombudsman or regulator.", span: "md:col-span-4" },
];

const publicRoutes = [
  { n: "National Consumer Helpline", h: "https://consumerhelpline.gov.in" },
  { n: "RBI Ombudsman (CMS)", h: "https://cms.rbi.org.in" },
  { n: "Bima Bharosa (insurance)", h: "https://bimabharosa.irdai.gov.in" },
  { n: "MSME Samadhaan (delayed payments)", h: "https://samadhaan.msme.gov.in" },
];

export function Trust() {
  return (
    <section id="trust" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Trust and fairness" title="Built so both sides can trust the process." />
        <Reveal className="mt-10 grid gap-4 md:grid-cols-12">
          {items.map((it) => (
            <RevealItem key={it.t} className={cn(it.span)}>
              <div className="card-lift h-full rounded-3xl border bg-card p-7 shadow-soft">
                <it.icon className="size-6 text-ring" aria-hidden />
                <h3 className="mt-4 text-xl font-semibold">{it.t}</h3>
                <p className="mt-2 text-muted-foreground">{it.d}</p>
              </div>
            </RevealItem>
          ))}
          <RevealItem className="md:col-span-5">
            <MediaSlot type="image" aspectRatio="4 / 3" sizes="(min-width: 768px) 40vw, 100vw" {...media.mediation} />
          </RevealItem>
          <RevealItem className="md:col-span-7">
            <div className="h-full rounded-3xl bg-ink p-8 text-ink-foreground">
              <h3 className="text-xl font-semibold">Free public routes you can use instead</h3>
              <p className="mt-2 max-w-prose text-sm opacity-80">These government channels are free. For many disputes they are the right first step.</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {publicRoutes.map((r) => (
                  <li key={r.n}><a href={r.h} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:opacity-80">{r.n}<span className="sr-only"> (opens in a new tab)</span></a></li>
                ))}
              </ul>
            </div>
          </RevealItem>
        </Reveal>
      </div>
    </section>
  );
}
