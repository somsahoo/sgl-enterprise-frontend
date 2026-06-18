import type { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  variant = "default",
  as = "h2",
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  variant?: "default" | "muted" | "navy";
  as?: "h1" | "h2";
}) {
  const bg =
    variant === "muted"
      ? "bg-muted/50"
      : variant === "navy"
        ? "bg-navy text-navy-foreground"
        : "bg-background";
  const Heading = as;
  return (
    <section id={id} className={`${bg} py-20 md:py-28`}>
      <div className="container-px mx-auto max-w-7xl">
        {(eyebrow || title || subtitle) && (
          <div className="mx-auto max-w-2xl text-center">
            {eyebrow && (
              <span className="inline-block rounded-full bg-primary/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-navy">
                {eyebrow}
              </span>
            )}
            {title && (
              <Heading className="mt-4 text-3xl font-bold sm:text-4xl md:text-5xl">{title}</Heading>
            )}
            {subtitle && (
              <p
                className={`mt-4 text-base leading-relaxed md:text-lg ${variant === "navy" ? "text-navy-foreground/70" : "text-muted-foreground"}`}
              >
                {subtitle}
              </p>
            )}
          </div>
        )}
        <div className={eyebrow || title || subtitle ? "mt-14" : ""}>{children}</div>
      </div>
    </section>
  );
}
