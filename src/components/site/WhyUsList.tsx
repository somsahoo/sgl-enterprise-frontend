import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { WHY_US } from "./data";

export function WhyUsList() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {WHY_US.map((w, i) => (
        <motion.div
          key={w}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05 }}
          className="flex items-start gap-3 rounded-xl border border-border bg-card p-4"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
          <span className="text-sm font-medium text-navy">{w}</span>
        </motion.div>
      ))}
    </div>
  );
}
