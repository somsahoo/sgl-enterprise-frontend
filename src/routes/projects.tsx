import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { ProjectsGrid } from "@/components/site/ProjectsGrid";
import { CtaBanner } from "@/components/site/CtaBanner";
import { IMAGES } from "@/components/site/data";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Solar Projects in Odisha — SGL Enterprise" },
      {
        name: "description",
        content:
          "Featured residential, commercial, industrial and agricultural solar installations completed by SGL Enterprise across Odisha.",
      },
      { property: "og:title", content: "Solar Projects — SGL Enterprise" },
      { property: "og:description", content: "Our recent solar installations across Odisha." },
      { property: "og:url", content: "https://sglenterprise.lovable.app/projects" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: IMAGES.sgl4.url },
    ],
    links: [{ rel: "canonical", href: "https://sglenterprise.lovable.app/projects" }],
  }),
  component: () => (
    <>
      <Section
        as="h1"
        eyebrow="Projects"
        title="Solar Installations Across Odisha"
        subtitle="A selection of solar systems we've designed, installed and commissioned."
      >
        <ProjectsGrid />
      </Section>
      <CtaBanner />
    </>
  ),
});
