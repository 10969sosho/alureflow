"use client";

import { motion } from "framer-motion";
import {
  UtensilsCrossed, Pill, Zap, HardHat, Car, FlaskConical,
  ShoppingBag, Package, Wrench,
} from "lucide-react";
import Reveal from "../ui/Reveal";
import { cn } from "@/lib/utils";

const industries = [
  { icon: UtensilsCrossed, name: "Food Distributor", color: "from-orange-400 to-red-400", bg: "bg-orange-50", desc: "Cold chain & expiry tracking" },
  { icon: Pill, name: "Medical Distributor", color: "from-teal-400 to-cyan-400", bg: "bg-teal-50", desc: "Batch & compliance ready" },
  { icon: Zap, name: "Electrical", color: "from-amber-400 to-yellow-400", bg: "bg-amber-50", desc: "SKUs in the thousands" },
  { icon: HardHat, name: "Building Materials", color: "from-slate-500 to-slate-700", bg: "bg-slate-100", desc: "Heavy logistics & weight" },
  { icon: Car, name: "Automotive Parts", color: "from-blue-500 to-indigo-500", bg: "bg-blue-50", desc: "Fitment & cross-reference" },
  { icon: FlaskConical, name: "Chemical", color: "from-purple-500 to-fuchsia-500", bg: "bg-purple-50", desc: "Hazmat & lot control" },
  { icon: ShoppingBag, name: "FMCG", color: "from-pink-500 to-rose-500", bg: "bg-pink-50", desc: "High velocity & promo logic" },
  { icon: Package, name: "Consumer Goods", color: "from-cyan-500 to-blue-500", bg: "bg-cyan-50", desc: "Multi-channel fulfillment" },
  { icon: Wrench, name: "Industrial Supply", color: "from-green-500 to-emerald-500", bg: "bg-green-50", desc: "B2B contracts & pricing" },
];

export default function Industries() {
  return (
    <section id="industries" className="relative section-pad py-28 overflow-hidden bg-surface-pink">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="container-x relative">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <span className="chip glass w-fit text-brand-purple">Industries</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-5 font-display text-display font-semibold tracking-tight text-slate-900 text-balance">
                Built for the Realities of <span className="gradient-text">Distribution.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-sm text-slate-600">
              Nine industries. One engineering philosophy: fit the software to the business, never the other way.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <Reveal key={ind.name} direction="up" delay={(i % 3) * 0.08}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative h-full overflow-hidden rounded-4xl glass-card gradient-border p-6"
              >
                {/* gradient wash on hover */}
                <div className={cn("absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-500 group-hover:opacity-10", ind.color)} />

                <div className="relative flex items-start justify-between">
                  <div className={cn("grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6", ind.color)}>
                    <ind.icon className="h-7 w-7 text-white" />
                  </div>
                  <span className="font-display text-3xl font-bold text-slate-200">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="relative mt-5 font-display text-xl font-semibold text-slate-900">
                  {ind.name}
                </h3>
                <p className="relative mt-1.5 text-sm text-slate-600">{ind.desc}</p>

                <motion.div
                  className="relative mt-5 h-1 w-12 overflow-hidden rounded-full bg-slate-100"
                >
                  <motion.div
                    className={cn("h-full rounded-full bg-gradient-to-r", ind.color)}
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.05 }}
                  />
                </motion.div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
