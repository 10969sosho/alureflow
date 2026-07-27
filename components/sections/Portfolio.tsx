"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Boxes, Warehouse, ShoppingCart, Factory, LayoutDashboard, BarChart3 } from "lucide-react";
import Reveal from "../ui/Reveal";
import { cn } from "@/lib/utils";

const projects = [
  {
    title: "ERP Distributor",
    cat: "Full System",
    icon: LayoutDashboard,
    desc: "End-to-end ERP for a multi-branch distributor with 12,000+ SKUs.",
    color: "from-brand-blue to-brand-cyan",
    bg: "bg-brand-blue/10",
    span: "lg:col-span-2 lg:row-span-2",
    stat: "12K+ SKUs · 4 branches",
  },
  {
    title: "Warehouse System",
    cat: "WMS",
    icon: Warehouse,
    desc: "Bin-level tracking with barcode scanning.",
    color: "from-brand-teal to-brand-success",
    bg: "bg-brand-teal/10",
    span: "",
    stat: "98% pick accuracy",
  },
  {
    title: "Sales Management",
    cat: "SFA",
    icon: ShoppingCart,
    desc: "Field sales app with route optimization.",
    color: "from-brand-orange to-brand-warning",
    bg: "bg-brand-orange/10",
    span: "",
    stat: "3x faster ordering",
  },
  {
    title: "Inventory",
    cat: "Module",
    icon: Boxes,
    desc: "Realtime stock with AI reordering.",
    color: "from-brand-purple to-brand-blue",
    bg: "bg-brand-purple/10",
    span: "",
    stat: "−40% stockouts",
  },
  {
    title: "Production",
    cat: "MFG",
    icon: Factory,
    desc: "BOM, work orders, capacity planning.",
    color: "from-brand-warning to-brand-orange",
    bg: "bg-brand-warning/10",
    span: "",
    stat: "28% throughput gain",
  },
  {
    title: "Dashboard",
    cat: "BI",
    icon: BarChart3,
    desc: "Executive analytics with predictive insights.",
    color: "from-brand-cyan to-brand-purple",
    bg: "bg-brand-cyan/10",
    span: "lg:col-span-2",
    stat: "Realtime KPIs",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative section-pad py-28 overflow-hidden bg-surface-slate">
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="container-x relative">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <span className="chip glass w-fit text-brand-blue">Portfolio</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-5 font-display text-display font-semibold tracking-tight text-slate-900 text-balance">
                Work That <span className="gradient-text">Runs Businesses.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-sm text-slate-600">
              Not mockups. Live systems powering distribution companies across Indonesia.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid auto-rows-[240px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((p, i) => (
            <Reveal key={p.title} direction="scale" delay={(i % 4) * 0.06} className={p.span}>
              <motion.div
                whileHover={{ y: -8 }}
                className="group relative h-full overflow-hidden rounded-4xl glass-card gradient-border p-7"
              >
                {/* gradient orb */}
                <div className={cn("absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-50", p.color)} />

                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-start justify-between">
                    <div className={cn("grid h-14 w-14 place-items-center rounded-2xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6", p.bg)}>
                      <p.icon className={cn("h-7 w-7 bg-gradient-to-br bg-clip-text text-transparent", p.color)} />
                    </div>
                    <span className="chip glass text-[10px] text-slate-600">{p.cat}</span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-semibold text-slate-900">{p.title}</h3>
                    <p className="mt-1.5 text-sm text-slate-600">{p.desc}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className={cn("text-xs font-semibold bg-gradient-to-r bg-clip-text text-transparent", p.color)}>
                        {p.stat}
                      </span>
                      <motion.span
                        className="grid h-9 w-9 place-items-center rounded-full bg-slate-900 text-white"
                        whileHover={{ rotate: 45, scale: 1.1 }}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </motion.span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
