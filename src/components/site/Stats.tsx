import { motion } from "framer-motion";
import { TrendingDown, Leaf, CloudOff, PiggyBank } from "lucide-react";

const STATS = [
  { icon: TrendingDown, value: "Up to 95%", label: "Lower Electricity Bills" },
  { icon: Leaf, value: "100% Clean", label: "Renewable Energy" },
  { icon: CloudOff, value: "30+ tCO₂", label: "Reduced Carbon Footprint (lifetime)" },
  { icon: PiggyBank, value: "₹15L+", label: "Long-Term Savings (per 10 kW)" },
];

export function Stats() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {STATS.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.07 }}
          className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur"
        >
          <s.icon className="h-7 w-7 text-primary" />
          <div className="mt-4 text-3xl font-extrabold tracking-tight">{s.value}</div>
          <div className="mt-1 text-sm text-navy-foreground/70">{s.label}</div>
        </motion.div>
      ))}
    </div>
  );
}
