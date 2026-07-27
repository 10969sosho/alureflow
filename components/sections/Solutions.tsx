"use client";

import { motion } from "framer-motion";
import {
  Boxes, Warehouse, ShoppingCart, Handshake, Users, Wallet,
  Calculator, Factory, Smartphone, Plug, BarChart3, LayoutGrid,
} from "lucide-react";
import Reveal from "../ui/Reveal";
import { cn } from "@/lib/utils";

const solutions = [
  { icon: LayoutGrid, title: "Custom ERP", desc: "End-to-end system built around your workflows.", span: "md:col-span-2", color: "from-brand-blue to-brand-cyan", iconBg: "bg-brand-blue/10 text-brand-blue" },
  { icon: Boxes, title: "Inventory Management", desc: "Realtime stock across warehouses.", span: "", color: "from-brand-purple to-brand-blue", iconBg: "bg-brand-purple/10 text-brand-purple" },
  { icon: Warehouse, title: "Warehouse Management", desc: "Bin-level tracking & pick paths.", span: "", color: "from-brand-teal to-brand-success", iconBg: "bg-brand-teal/10 text-brand-teal" },
  { icon: ShoppingCart, title: "Purchasing", desc: "Smart PO automation & supplier portal.", span: "", color: "from-brand-orange to-brand-warning", iconBg: "bg-brand-orange/10 text-brand-orange" },
  { icon: Handshake, title: "Sales", desc: "Order entry, pricing tiers, invoicing.", span: "", color: "from-brand-blue to-brand-purple", iconBg: "bg-brand-blue/10 text-brand-blue" },
  { icon: Users, title: "CRM", desc: "Customer 360° & sales pipeline.", span: "", color: "from-brand-cyan to-brand-teal", iconBg: "bg-brand-cyan/10 text-brand-cyan" },
  { icon: Wallet, title: "Finance", desc: "Cashflow, AR/AP, multi-currency.", span: "md:col-span-2", color: "from-brand-success to-brand-teal", iconBg: "bg-brand-success/10 text-brand-success" },
  { icon: Calculator, title: "Accounting", desc: "GL & tax integration.", span: "", color: "from-brand-purple to-brand-orange", iconBg: "bg-brand-purple/10 text-brand-purple" },
  { icon: Factory, title: "Production", desc: "BOM & manufacturing orders.", span: "", color: "from-brand-orange to-brand-warning", iconBg: "bg-brand-orange/10 text-brand-orange" },
  { icon: Smartphone, title: "Mobile App", desc: "Field sales & warehouse on-the-go.", span: "", color: "from-brand-blue to-brand-purple", iconBg: "bg-brand-blue/10 text-brand-blue" },
  { icon: Plug, title: "API Integration", desc: "Connect anything. Sync everything.", span: "", color: "from-brand-teal to-brand-cyan", iconBg: "bg-brand-teal/10 text-brand-teal" },
  { icon: BarChart3, title: "Business Intelligence", desc: "Dashboards, KPIs & predictive insights.", span: "md:col-span-2", color: "from-brand-purple to-brand-blue", iconBg: "bg-brand-purple/10 text-brand-purple" },
];

export default function Solutions() {
  return (
    <section id="solutions" className="relative section-pad py-28 overflow-hidden bg-surface-cyan">
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="container-x relative">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <span className="chip glass w-fit text-brand-teal">Our Solutions</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-5 font-display text-display font-semibold tracking-tight text-slate-900 text-balance">
                One Platform. <span className="gradient-text">Every Operation.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-sm text-slate-600">
              Twelve interconnected modules that speak the same language—your
              business logic.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid auto-rows-[180px] grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
          {solutions.map((s, i) => (
            <Reveal
              key={s.title}
              direction="scale"
              delay={(i % 4) * 0.05}
              className={cn(s.span)}
            >
              <motion.div
                whileHover={{ y: -6 }}
                className="group relative h-full overflow-hidden rounded-4xl glass-card gradient-border p-6"
              >
                {/* hover glow */}
                <div className={cn("absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40", s.color)} />
                <div className="relative flex h-full flex-col justify-between">
                  <div className={cn("grid h-12 w-12 place-items-center rounded-2xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6", s.iconBg)}>
                    <s.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-slate-900">{s.title}</h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{s.desc}</p>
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
