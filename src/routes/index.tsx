import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/config/site";
import { Hero } from "@/components/site/Hero";
import { HowItWorks } from "@/components/site/HowItWorks";
import { Audiences } from "@/components/site/Audiences";
import { Trust } from "@/components/site/Trust";
import { Faq, faqs } from "@/components/site/Faq";
import { RouteCheck } from "@/components/site/RouteCheck";
import { Contact } from "@/components/site/Contact";
import { Solutions } from "@/components/site/Solutions";
import { PublicFigures } from "@/components/site/PublicFigures";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "LegalService", name: site.name, description: site.description, areaServed: "IN" },
    { "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${site.name} — ${site.tagline}` },
      { name: "description", content: site.description },
      { property: "og:title", content: `${site.name} — ${site.tagline}` },
      { property: "og:description", content: site.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <main id="main" className="animate-in fade-in duration-300">
        <Hero />
        <Solutions />
        <RouteCheck />
        <HowItWorks />
        <Audiences />
        <Trust />
        <PublicFigures limit={4} />
        <Faq />
        <Contact />
      </main>
    </>
  );
}

