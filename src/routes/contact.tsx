import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { LeadForm } from "@/components/site/LeadForm";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact SGL Enterprise — Solar Installer Bhubaneswar" },
      {
        name: "description",
        content:
          "Get a free quote from SGL Enterprise. Call +91 89085 96892 or visit our office in Niladri Vihar, Chandrasekharpur, Bhubaneswar.",
      },
      { property: "og:title", content: "Contact SGL Enterprise" },
      { property: "og:description", content: "Free site survey & solar quote in Odisha." },
      { property: "og:url", content: "https://sglenterprise.lovable.app/contact" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://sglenterprise.lovable.app/contact" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "SGL Enterprise Solar Solution",
          image: "https://sglenterprise.lovable.app/og-image.jpg",
          telephone: "+91-89085-96892",
          email: "info@sglsolarodisha.com",
          url: "https://sglenterprise.lovable.app/",
          address: {
            "@type": "PostalAddress",
            streetAddress: "HIG-07, Prachi Enclave Road, Niladri Vihar, Chandrasekharpur",
            addressLocality: "Bhubaneswar",
            addressRegion: "Odisha",
            postalCode: "751021",
            addressCountry: "IN",
          },
          openingHours: "Mo-Sa 09:00-19:00",
          areaServed: "Odisha, India",
        }),
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const items = [
    {
      icon: MapPin,
      title: "Office",
      value:
        "HIG-07, Prachi Enclave Road, Niladri Vihar, Chandrasekharpur, Bhubaneswar, Odisha – 751021",
    },
    { icon: Phone, title: "Phone", value: "+91 89085 96892", href: "tel:+918908596892" },
    {
      icon: Mail,
      title: "Email",
      value: "info@sglsolarodisha.com",
      href: "mailto:info@sglsolarodisha.com",
    },
    { icon: Clock, title: "Hours", value: "Mon – Sat · 9:00 AM – 7:00 PM" },
  ];
  return (
    <>
      <Section
        as="h1"
        eyebrow="Contact"
        title="Contact SGL Enterprise Solar"
        subtitle="Tell us about your site and requirements — we'll respond within one business day with next steps."
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-4">
            {items.map((it) => (
              <div
                key={it.title}
                className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5"
              >
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-navy">
                  <it.icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    {it.title}
                  </div>
                  {it.href ? (
                    <a
                      href={it.href}
                      className="mt-1 block text-sm font-medium text-navy hover:text-primary"
                    >
                      {it.value}
                    </a>
                  ) : (
                    <div className="mt-1 text-sm font-medium text-navy">{it.value}</div>
                  )}
                </div>
              </div>
            ))}
            <div className="overflow-hidden rounded-2xl border border-border">
              <iframe
                title="SGL Enterprise Office Map"
                src="https://www.google.com/maps?q=Niladri+Vihar,+Chandrasekharpur,+Bhubaneswar,+Odisha+751021&output=embed"
                className="h-64 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
          <LeadForm />
        </div>
      </Section>
    </>
  );
}
