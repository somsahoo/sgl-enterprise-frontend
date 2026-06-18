import { motion } from "framer-motion";
import { PROCESS } from "./data";

export function Process() {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {PROCESS.map((p, i) => (
        <motion.div
          key={p.step}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05 }}
          className="relative rounded-2xl border border-border bg-card p-6"
        >
          <div className="text-5xl font-extrabold text-primary/30">{p.step}</div>
          <h3 className="mt-3 text-lg font-semibold text-navy">{p.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
        </motion.div>
      ))}
    </div>
  );
}
