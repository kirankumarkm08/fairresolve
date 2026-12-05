import { Building2, Store, UserRound } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SectionHeading } from "./Reveal";
import { MediaSlot } from "./MediaSlot";
import { media } from "@/content/media";

const groups = [
  { id: "business", icon: Building2, label: "Enterprises", title: "For grievance and legal-ops teams", img: media.enterprise,
    points: ["Offer customers or merchants an independent process after support has failed.", "One managed workflow with a record of every step.", "Settlement terms tracked through to completion."] },
  { id: "individual", icon: Store, label: "Individuals & small businesses", title: "For people and small firms with a stuck dispute", img: media.shopkeeper,
    points: ["Raise an unresolved issue, such as an unpaid invoice or a refund.", "We first check if a free public route suits you better.", "You stay in control and can stop at any time.", "We do not give legal advice or promise a result."] },
  { id: "respondent", icon: UserRound, label: "If you were invited", title: "For the other party in a dispute", img: media.letter,
    points: ["Joining is voluntary. You can review the case before deciding.", "You may decline, ask questions or make your own offer.", "The facilitator is neutral and does not take sides.", "You keep full access to courts, ombudsmen and other legal channels."] },
];

export function Audiences() {
  return (
    <section id="who" className="bg-secondary/60 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Who it's for" title="One fair process, three starting points." />
        <Tabs defaultValue="business" className="mt-10">
          <TabsList className="grid h-auto w-full grid-cols-1 gap-1 rounded-2xl p-1 lg:flex lg:w-fit">
            {groups.map((g) => (
              <TabsTrigger key={g.id} value={g.id} className="min-h-11 min-w-0 justify-start gap-2 whitespace-normal rounded-xl px-3 py-2 text-left lg:justify-center"><g.icon className="size-4 shrink-0" aria-hidden /><span className="min-w-0">{g.label}</span></TabsTrigger>
            ))}
          </TabsList>
          {groups.map((g) => (
            <TabsContent key={g.id} value={g.id} className="mt-6 animate-in fade-in duration-300">
              <div className="grid items-center gap-8 rounded-3xl border bg-card p-6 shadow-elevated sm:p-10 md:grid-cols-12">
                <div className="md:col-span-7">
                <h3 className="text-2xl font-semibold">{g.title}</h3>
                <ul className="mt-6 grid gap-4">
                  {g.points.map((p) => (
                    <li key={p} className="flex gap-3"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden /><span>{p}</span></li>
                  ))}
                </ul>
                </div>
                <MediaSlot type="image" aspectRatio="4 / 3" sizes="(min-width: 768px) 35vw, 100vw" className="md:col-span-5" {...g.img} />
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}

