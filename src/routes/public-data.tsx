import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/config/site";
import { media } from "@/content/media";
import { PageHero } from "@/components/site/PageShell";
import { PublicFigures } from "@/components/site/PublicFigures";
import { Trust } from "@/components/site/Trust";

export const Route = createFileRoute("/public-data")({
  head: () => ({
    meta: [
      { title: `Public data and free routes — ${site.name}` },
      { name: "description", content: "Sourced public figures on consumer, banking, insurance and MSME disputes in India, plus the free government routes." },
      { property: "og:title", content: `Public data and free routes — ${site.name}` },
      { property: "og:description", content: "Sourced public figures on consumer, banking, insurance and MSME disputes in India, plus the free government routes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <main id="main" className="animate-in fade-in duration-300">
      <PageHero image={media.shopkeeper} eyebrow="Public data" title="What the official numbers say." intro="Every figure shows its source and period. None of them are our own results." />
      <PublicFigures />
      <Trust />
    </main>
  );
}
