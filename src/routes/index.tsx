import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { Section } from "@/components/site/Section";
import { ServicesGrid } from "@/components/site/ServicesGrid";
import { ProjectsGrid } from "@/components/site/ProjectsGrid";
import { Stats } from "@/components/site/Stats";
import { Process } from "@/components/site/Process";
import { WhyUsList } from "@/components/site/WhyUsList";
import { FaqList } from "@/components/site/FaqList";
import { CtaBanner } from "@/components/site/CtaBanner";
import { LeadForm } from "@/components/site/LeadForm";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { IMAGES } from "@/components/site/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SGL Enterprise — Solar Installation Company in Bhubaneswar, Odisha" },
      {
        name: "description",
        content:
          "Trusted solar panel installer in Bhubaneswar. Rooftop, on-grid, off-grid, hybrid, agricultural and industrial solar solutions across Odisha.",
      },
      { property: "og:title", content: "SGL Enterprise — Solar Solutions in Odisha" },
      {
        property: "og:description",
        content: "Rooftop & commercial solar installations across Odisha. Free site survey.",
      },
      { property: "og:url", content: "https://sglenterprise.lovable.app/" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: IMAGES.sgl6.url },
    ],
    links: [{ rel: "canonical", href: "https://sglenterprise.lovable.app/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />

      <Section
        eyebrow="What We Do"
        title="End-to-end Solar Services"
        subtitle="From a single solar water heater to multi-megawatt industrial plants — we engineer, install and maintain every component of your solar system."
      >
        <ServicesGrid limit={8} />
        <div className="mt-10 text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-primary"
          >
            View all services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>

      <Section
        variant="muted"
        eyebrow="Why SGL"
        title="Why Odisha trusts SGL Enterprise"
        subtitle="Since 2017 we've installed solar systems for homes, businesses, farms and institutions across the state."
      >
        <WhyUsList />
      </Section>

      <Section
        variant="navy"
        eyebrow="Solar Benefits"
        title="Cleaner energy. Lower bills. Real savings."
        subtitle="Switching to solar is one of the highest-ROI investments a homeowner or business can make today."
      >
        <Stats />
      </Section>

      <Section
        eyebrow="Featured Projects"
        title="Our recent installations"
        subtitle="A snapshot of the systems we've designed and commissioned across Odisha."
      >
        <ProjectsGrid limit={6} />
        <div className="mt-10 text-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-primary"
          >
            See all projects <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>

      <Section
        variant="muted"
        eyebrow="Our Process"
        title="How we deliver your solar project"
        subtitle="A simple, transparent six-step process designed around your time and goals."
      >
        <Process />
      </Section>

      <Section
        eyebrow="FAQs"
        title="Frequently asked questions"
        subtitle="Quick answers to the most common questions we hear from new solar customers in Odisha."
      >
        <FaqList />
      </Section>

      <CtaBanner />

      <Section
        eyebrow="Contact"
        title="Request your free solar quote"
        subtitle="Fill in a few details and our team will get back to you within one business day."
      >
        <div className="mx-auto max-w-2xl">
          <LeadForm />
        </div>
      </Section>
    </>
  );
}
