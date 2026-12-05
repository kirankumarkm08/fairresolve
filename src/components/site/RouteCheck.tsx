import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { RotateCcw } from "lucide-react";
import { screeningRoutes } from "@/content/blueprint";
import { suggestRoute, type RouteAnswers } from "@/lib/route-check";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "./Reveal";
import { cn } from "@/lib/utils";

const questions: { key: keyof RouteAnswers; q: string; hint: string }[] = [
  { key: "urgent", q: "Is it urgent, criminal or about someone's safety?", hint: "For example fraud, threats or an emergency." },
  { key: "activeCase", q: "Is a court, consumer commission or ombudsman already handling it?", hint: "A case you or the other side has already filed." },
  { key: "triedSupport", q: "Have you already complained to the other side without a fix?", hint: "Customer care, email or a written complaint." },
  { key: "stillTalking", q: "Are you and the other side still on speaking terms?", hint: "Can you exchange messages calmly?" },
];

export function RouteCheck() {
  const [answers, setAnswers] = useState<Partial<RouteAnswers>>({});
  const step = questions.findIndex((q) => answers[q.key] === undefined);
  const early = answers.urgent === true || answers.activeCase === true || answers.triedSupport === false;
  const done = step === -1 || early;
  const full: RouteAnswers = { urgent: false, activeCase: false, triedSupport: true, stillTalking: true, ...answers };
  const result = done ? screeningRoutes.find((r) => r.id === suggestRoute(full)) : undefined;
  const current = done ? undefined : questions[step];

  return (
    <section id="check" className="py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-12">
        <div className="md:col-span-5">
          <SectionHeading eyebrow="Check your route" title="Which route fits your dispute?" intro="Four quick questions. Nothing is saved or sent. This is a guide, not legal advice — a case manager confirms the real route." />
        </div>
        <div className="md:col-span-7" aria-live="polite">
          <div className="rounded-3xl border bg-card p-6 shadow-soft sm:p-8">
            <div className="flex gap-1.5" aria-hidden>
              {questions.map((q, i) => (
                <span key={q.key} className={cn("h-1.5 flex-1 rounded-full", done || i < step ? "bg-accent" : i === step ? "bg-ring/40" : "bg-muted")} />
              ))}
            </div>
            {current ? (
              <fieldset className="mt-6">
                <legend className="text-sm text-muted-foreground">Question {step + 1} of {questions.length}</legend>
                <p className="mt-2 font-display text-2xl font-semibold">{current.q}</p>
                <p className="mt-1 text-sm text-muted-foreground">{current.hint}</p>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[true, false].map((v) => (
                    <Button key={String(v)} variant={v ? "default" : "outline"} size="lg" className="rounded-2xl active:scale-[0.97]" onClick={() => setAnswers((a) => ({ ...a, [current.key]: v }))}>
                      {v ? "Yes" : "No"}
                    </Button>
                  ))}
                </div>
              </fieldset>
            ) : result ? (
              <div className="mt-6">
                <p className="text-sm text-muted-foreground">Suggested route</p>
                <p className="mt-1 font-display text-3xl font-semibold">{result.label}</p>
                <p className="mt-3 text-muted-foreground">{result.d}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {result.tone === "go" ? (
                    <Button asChild size="lg" className="rounded-full active:scale-[0.97]"><a href="#contact">Send an enquiry</a></Button>
                  ) : result.id === "public" ? (
                    <Button asChild size="lg" className="rounded-full active:scale-[0.97]"><Link to="/public-data">See free public routes</Link></Button>
                  ) : null}
                  <Button variant="ghost" size="lg" className="rounded-full" onClick={() => setAnswers({})}><RotateCcw aria-hidden />Start again</Button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
