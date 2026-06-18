import { motion } from "framer-motion";
import { MapPin, Zap } from "lucide-react";
import { PROJECTS } from "./data";

export function ProjectsGrid({ limit }: { limit?: number }) {
  const items = limit ? PROJECTS.slice(0, limit) : PROJECTS;
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((p, i) => (
        <motion.article
          key={p.title + i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: i * 0.05, duration: 0.5 }}
          className="group overflow-hidden rounded-2xl border border-border bg-card transition hover:shadow-[var(--shadow-elegant)]"
        >
          <div className="relative aspect-[4/3] overflow-hidden">
            <img
              src={p.image}
              alt={p.title}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary-foreground">
              {p.category}
            </span>
          </div>
          <div className="p-5">
            <h3 className="text-lg font-semibold text-navy">{p.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
            <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-accent" /> {p.location}
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-navy">
                <Zap className="h-3.5 w-3.5 text-primary" /> {p.capacity}
              </span>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
