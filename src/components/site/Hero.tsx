import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Sparkles, ShieldCheck, Wrench, IndianRupee, ArrowRight } from "lucide-react";
import { IMAGES } from "./data";

const badges = [
  { icon: Wrench, label: "Professional Installation" },
  { icon: ShieldCheck, label: "Quality Components" },
  { icon: Sparkles, label: "Reliable Support" },
  { icon: IndianRupee, label: "Affordable Solutions" },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-navy-foreground">
      <div className="absolute inset-0 -z-10">
        <img
          src={IMAGES.sgl6.url}
          alt="Solar installation"
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      </div>

      <div className="container-px mx-auto grid max-w-7xl gap-12 py-24 md:py-32 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Estd. 2017 · Bhubaneswar,
            Odisha
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-[64px]"
          >
            Powering Odisha with{" "}
            <span className="bg-gradient-to-r from-primary to-yellow-300 bg-clip-text text-transparent">
              Smart Solar
            </span>{" "}
            Energy Solutions
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-navy-foreground/75 md:text-lg"
          >
            Residential, commercial, industrial and agricultural solar installations across Odisha —
            engineered, installed and serviced end-to-end by SGL Enterprise.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition hover:brightness-95"
            >
              Get Free Consultation <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3 text-sm font-semibold text-navy-foreground backdrop-blur transition hover:bg-white/10"
            >
              Request Site Survey
            </Link>
          </motion.div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {badges.map((b, i) => (
              <motion.div
                key={b.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.08 }}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-3 text-xs font-medium text-navy-foreground/85 backdrop-blur"
              >
                <b.icon className="h-4 w-4 shrink-0 text-primary" /> {b.label}
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="relative hidden lg:block"
        >
          <div className="absolute -inset-6 rounded-3xl bg-primary/20 blur-3xl" />
          <div className="relative grid grid-cols-2 gap-4">
            <img
              src={IMAGES.sgl1.url}
              alt="Solar water heater install"
              className="aspect-[4/5] w-full rounded-2xl object-cover ring-1 ring-white/15"
            />
            <img
              src={IMAGES.sgl5.url}
              alt="Solar agriculture pump"
              className="mt-10 aspect-[4/5] w-full rounded-2xl object-cover ring-1 ring-white/15"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
