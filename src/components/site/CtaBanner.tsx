import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-primary py-16 text-primary-foreground">
      <div className="container-px mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <h3 className="text-2xl font-bold sm:text-3xl">Ready to switch to solar?</h3>
          <p className="mt-2 text-sm text-primary-foreground/80 md:text-base">
            Get a free site survey and a transparent quote for your home, business or farm.
          </p>
        </div>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-navy-foreground transition hover:bg-navy/90"
        >
          Request Free Quote <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
