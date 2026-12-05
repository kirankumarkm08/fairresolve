import { Link } from "@tanstack/react-router";
import { CheckCircle2, Circle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const options = ["See recommended options", "Talk to a case manager", "Decline participation"];

function Panel({ children }: { children: React.ReactNode }) {
  return (
    <div className="solution-panel img-zoom card-lift relative grid min-h-80 place-items-center rounded-3xl p-4 sm:p-6 lg:aspect-[16/10]">
      {children}
    </div>
  );
}

export function Solutions() {
  return (
    <section id="solutions" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="reveal mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-normal sm:text-5xl">Our solutions</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Talk it through directly, or bring in a neutral mediator to help both sides reach an agreement you both accept. You decide the outcome. We don't decide who is right.
          </p>
          <Button asChild size="lg" className="mt-8 rounded-full active:scale-[0.97]">
            <Link to="/" hash="contact">Talk to us</Link>
          </Button>
        </div>

        <div className="mt-8 grid gap-8 sm:mt-14 md:grid-cols-2">
          <article className="reveal-item">
            <Panel>
              <div className="w-full max-w-xs rounded-2xl bg-card p-5 text-card-foreground shadow-soft">
                <p className="font-medium">Would you like to</p>
                <ul className="mt-4 grid gap-2">
                  {options.map((o) => (
                    <li key={o} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border px-3 py-3 text-sm">
                      <span className="min-w-0">{o}</span><Circle className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                    </li>
                  ))}
                </ul>
              </div>
            </Panel>
            <h3 className="mt-6 text-xl font-semibold">Online negotiation</h3>
            <p className="mt-2 text-muted-foreground">For when you want to settle it yourselves. You see the options, make offers, and either side can say no at any point.</p>
          </article>

          <article className="reveal-item">
            <Panel>
              <div className="w-full max-w-sm space-y-3">
                <div className="flex items-start gap-3 rounded-2xl bg-card p-5 text-card-foreground shadow-soft">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-ring" aria-hidden />
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">Settlement signed</p>
                    <p className="text-sm text-muted-foreground">Both parties agreed in writing</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl bg-card/90 p-5 text-card-foreground shadow-soft">
                  <Clock className="mt-0.5 size-5 shrink-0 text-muted-foreground" aria-hidden />
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">Awaiting performance</p>
                    <p className="text-sm text-muted-foreground">Signed is not the same as done — we track it</p>
                  </div>
                </div>
              </div>
            </Panel>
            <h3 className="mt-6 text-xl font-semibold">Online mediation</h3>
            <p className="mt-2 text-muted-foreground">For when you'd like help. A neutral mediator guides both sides towards an agreement. The mediator doesn't decide — any settlement is yours to accept or refuse.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
