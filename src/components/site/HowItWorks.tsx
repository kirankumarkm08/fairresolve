import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { SectionHeading } from "./Reveal";
import { MediaSlot } from "./MediaSlot";
import { media } from "@/content/media";
import { cn } from "@/lib/utils";
import { spring } from "@/lib/motion";

const steps = [
  { t: "Screen", d: "We check the dispute suits a voluntary settlement process. If a free public route fits better, we tell you." },
  { t: "Invite", d: "The other party gets a clear, neutral invitation. They may accept, ask questions or decline." },
  { t: "Negotiate", d: "Both sides share documents and make offers in one shared, private space." },
  { t: "Facilitate", d: "If talks stall, either side can ask for an independent facilitator to help them find common ground." },
  { t: "Perform", d: "Agreed terms are written down and tracked until they are carried out." },
];

export function HowItWorks() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 50%"] });
  const scaleY = useSpring(scrollYProgress, spring);
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(steps.length - 1, Math.floor(v * steps.length))));

  return (
    <section id="how-it-works" className="py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow="How it works" title="Five clear steps, no surprises." intro="Every step is explained in plain language. Nobody is forced to continue." />
          <MediaSlot type="image" aspectRatio="3 / 2" sizes="(min-width: 1024px) 40vw, 100vw" className="mt-8" {...media.videoCall} />
        </div>
        <ol ref={ref} className="relative lg:col-span-7">
          <div className="absolute left-5 top-2 bottom-2 w-px bg-border" aria-hidden />
          <motion.div className="absolute left-5 top-2 bottom-2 w-px origin-top bg-accent" style={{ scaleY }} aria-hidden />
          {steps.map((s, i) => (
            <li key={s.t} className="relative pb-12 pl-16 last:pb-0" aria-current={i === active ? "step" : undefined}>
              <span className={cn("absolute left-0 top-0 flex size-10 items-center justify-center rounded-full border text-sm font-semibold transition-colors duration-300", i <= active ? "border-accent bg-accent text-accent-foreground" : "bg-card text-muted-foreground")}>
                {i + 1}
              </span>
              <h3 className={cn("text-2xl font-semibold transition-opacity duration-300", i === active ? "opacity-100" : "opacity-60")}>{s.t}</h3>
              <p className="mt-2 max-w-prose text-muted-foreground">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
