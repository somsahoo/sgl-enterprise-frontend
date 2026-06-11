import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { ProjectsGrid } from "@/components/site/ProjectsGrid";
import { CtaBanner } from "@/components/site/CtaBanner";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Solar Projects in Odisha — SGL Enterprise" },
      { name: "description", content: "Featured residential, commercial, industrial and agricultural solar installations completed by SGL Enterprise across Odisha." },
      { property: "og:title", content: "Solar Projects — SGL Enterprise" },
      { property: "og:description", content: "Our recent solar installations across Odisha." },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: () => (
    <>
      <Section eyebrow="Projects" title="Installations across Odisha" subtitle="A selection of solar systems we've designed, installed and commissioned.">
        <ProjectsGrid />
      </Section>
      <CtaBanner />
    </>
  ),
});