import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { FaqList } from "@/components/site/FaqList";
import { CtaBanner } from "@/components/site/CtaBanner";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Solar FAQs — SGL Enterprise Odisha" },
      { name: "description", content: "Answers to the most common questions about rooftop solar, subsidies, costs, maintenance and installation timelines in Odisha." },
      { property: "og:title", content: "Solar FAQs — SGL Enterprise" },
      { property: "og:description", content: "Common solar questions answered." },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
  }),
  component: () => (
    <>
      <Section eyebrow="FAQ" title="Frequently asked questions" subtitle="Everything you need to know about going solar in Odisha.">
        <FaqList />
      </Section>
      <CtaBanner />
    </>
  ),
});