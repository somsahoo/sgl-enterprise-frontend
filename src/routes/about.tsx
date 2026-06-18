import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { WhyUsList } from "@/components/site/WhyUsList";
import { CtaBanner } from "@/components/site/CtaBanner";
import { IMAGES } from "@/components/site/data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — SGL Enterprise Solar Solution" },
      {
        name: "description",
        content:
          "Established in 2017, SGL Enterprise is an Odisha-based renewable energy company delivering rooftop, commercial, industrial and agricultural solar solutions.",
      },
      { property: "og:title", content: "About SGL Enterprise" },
      { property: "og:description", content: "Odisha's trusted solar installer since 2017." },
      { property: "og:image", content: IMAGES.sgl7.url },
      { property: "og:url", content: "https://sglenterprise.lovable.app/about" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://sglenterprise.lovable.app/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <Section
        as="h1"
        eyebrow="About Us"
        title="About SGL Enterprise Solar Solution"
        subtitle="SGL Enterprise Solar Solution is a Bhubaneswar-based renewable energy company providing solar power systems for homes, businesses, industries, institutions and agriculture across Odisha."
      >
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <img
            src={IMAGES.sgl1.url}
            alt="SGL installation team"
            className="aspect-[4/3] w-full rounded-2xl object-cover shadow-[var(--shadow-elegant)]"
          />
          <div>
            <h3 className="text-2xl font-bold text-navy">Our story</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
              Founded in 2017 by managing director Subrat Sahoo, SGL Enterprise was born from a
              simple belief — that Odisha's abundant sunlight should translate into affordable,
              reliable energy for every home, farm and business. Today, our in-house engineering and
              installation crews have commissioned hundreds of projects ranging from 200-LPD solar
              water heaters to 50 kW industrial plants.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
              We partner with Tier-1 manufacturers and certified electricians to deliver systems
              that are safe, durable and high-performing — backed by transparent quotes, fast
              installation and long-term service support.
            </p>
          </div>
        </div>
      </Section>

      <Section variant="muted" eyebrow="Why us" title="What sets us apart">
        <WhyUsList />
      </Section>

      <CtaBanner />
    </>
  );
}
