import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/config/site";
import { media } from "@/content/media";
import { PageHero } from "@/components/site/PageShell";
import { HowItWorks } from "@/components/site/HowItWorks";
import { ScreeningRoutes, ClosureLabels } from "@/components/site/Screening";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: `How it works — ${site.name}` },
      { name: "description", content: "The five steps, the five screening outcomes and the honest labels every case closes with." },
      { property: "og:title", content: `How it works — ${site.name}` },
      { property: "og:description", content: "The five steps, the five screening outcomes and the honest labels every case closes with." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <main id="main" className="animate-in fade-in duration-300">
      <PageHero image={media.signing} eyebrow="Process" title="How a case moves, step by step." intro="Screen, invite, negotiate, facilitate, perform. Anyone can stop at any point, and every case ends with a precise, honest label." />
      <HowItWorks />
      <ScreeningRoutes />
      <ClosureLabels />
    </main>
  );
}
