import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { ServicesGrid } from "@/components/site/ServicesGrid";
import { CtaBanner } from "@/components/site/CtaBanner";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Solar Services in Odisha — Rooftop, On-Grid, Off-Grid & More | SGL" },
      { name: "description", content: "Rooftop solar, on-grid, off-grid, hybrid systems, solar water pumps, street lights, inverters, batteries and AMC services across Odisha." },
      { property: "og:title", content: "Solar Services — SGL Enterprise" },
      { property: "og:description", content: "End-to-end solar services across Odisha." },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: () => (
    <>
      <Section eyebrow="Services" title="Complete solar solutions" subtitle="Every service you need to design, install, finance and maintain a high-performing solar system.">
        <ServicesGrid />
      </Section>
      <CtaBanner />
    </>
  ),
});