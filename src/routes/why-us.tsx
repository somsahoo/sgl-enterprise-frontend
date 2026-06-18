import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { WhyUsList } from "@/components/site/WhyUsList";
import { Process } from "@/components/site/Process";
import { Stats } from "@/components/site/Stats";
import { CtaBanner } from "@/components/site/CtaBanner";

export const Route = createFileRoute("/why-us")({
  head: () => ({
    meta: [
      { title: "Why Choose SGL — Trusted Solar Installer in Odisha" },
      {
        name: "description",
        content:
          "Expert team, Tier-1 products, transparent pricing and long-term support. Here's why customers across Odisha choose SGL Enterprise for solar.",
      },
      { property: "og:title", content: "Why Choose SGL Enterprise" },
      { property: "og:description", content: "Odisha's trusted solar installer." },
      { property: "og:url", content: "https://sglenterprise.lovable.app/why-us" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://sglenterprise.lovable.app/why-us" }],
  }),
  component: () => (
    <>
      <Section
        as="h1"
        eyebrow="Why Choose Us"
        title="Why Choose SGL Enterprise for Solar"
        subtitle="Eight reasons customers across Odisha pick SGL Enterprise for their solar projects."
      >
        <WhyUsList />
      </Section>
      <Section variant="navy" eyebrow="Impact" title="The numbers behind solar">
        <Stats />
      </Section>
      <Section variant="muted" eyebrow="Process" title="A simple six-step journey">
        <Process />
      </Section>
      <CtaBanner />
    </>
  ),
});
