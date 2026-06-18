import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { FaqList } from "@/components/site/FaqList";
import { CtaBanner } from "@/components/site/CtaBanner";
import { FAQS } from "@/components/site/data";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Solar FAQs — SGL Enterprise Odisha" },
      {
        name: "description",
        content:
          "Answers to the most common questions about rooftop solar, subsidies, costs, maintenance and installation timelines in Odisha.",
      },
      { property: "og:title", content: "Solar FAQs — SGL Enterprise" },
      { property: "og:description", content: "Common solar questions answered." },
      { property: "og:url", content: "https://sglenterprise.lovable.app/faq" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://sglenterprise.lovable.app/faq" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: () => (
    <>
      <Section
        as="h1"
        eyebrow="FAQ"
        title="Solar FAQs for Odisha"
        subtitle="Everything you need to know about going solar in Odisha."
      >
        <FaqList />
      </Section>
      <CtaBanner />
    </>
  ),
});
