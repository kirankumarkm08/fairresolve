import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MediaSlot } from "./MediaSlot";
import { media } from "@/content/media";

const points = ["Voluntary for both sides", "Neutral case manager", "Your legal options stay open"];

export function Hero() {
  return (
    <section id="top" className="hero-video relative isolate flex items-center overflow-hidden bg-ink pt-28 pb-20 text-hero-foreground sm:min-h-[min(920px,92svh)] sm:pt-36 sm:pb-24">
      {/* Full-bleed video: 16:9 MP4/WebM under 5 MB; poster 1600×900 WebP. */}
      <MediaSlot type="video" aspectRatio="16 / 9" priority fill playbackControl className="absolute inset-0" {...media.hero} />
      <div className="hero-video-shade pointer-events-none absolute inset-0" aria-hidden />
      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-6xl px-5">
        <div className="pointer-events-auto max-w-2xl">
          <p className="hero-in flex items-center gap-2 text-xs text-hero-muted sm:text-sm">
            <span className="size-2 shrink-0 rounded-full bg-accent" aria-hidden />
            Advocate-led online dispute resolution · India
          </p>
          <h1 className="hero-in mt-5 text-balance text-4xl font-semibold leading-[1.08] tracking-normal [animation-delay:80ms] sm:text-5xl lg:text-7xl">
            Settle disputes <span className="italic text-accent">calmly</span>, fairly and online.
          </h1>
          <p className="hero-in mt-5 max-w-xl text-base leading-relaxed text-hero-muted [animation-delay:160ms] sm:text-lg lg:text-xl">
            A managed, settlement-first process for when ordinary support has failed. Both sides take part by choice, see the same
            information and keep every legal option open.
          </p>
          <div className="hero-in mt-6 grid gap-3 [animation-delay:240ms] sm:mt-9 sm:flex sm:flex-wrap">
            <Button asChild size="lg" variant="secondary" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <a href="#check">Check your route <ArrowRight className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden /></a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-hero-foreground/40 bg-hero-surface text-hero-foreground hover:border-hero-foreground hover:bg-hero-surface">
              <a href="/businesses">For businesses</a>
            </Button>
          </div>
          <ul className="hero-in mt-6 grid gap-2 text-xs text-hero-muted [animation-delay:320ms] sm:mt-10 sm:flex sm:flex-wrap sm:gap-x-6 sm:gap-y-3 sm:text-sm">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-2"><CheckCircle2 className="size-4 shrink-0 text-accent" aria-hidden />{p}</li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}
