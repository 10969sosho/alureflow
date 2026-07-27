"use client";

import { motion } from "framer-motion";
import { Clock, Target, Gauge, LayoutDashboard, TrendingUp, TrendingDown, ArrowRight } from "lucide-react";
import Reveal from "../ui/Reveal";
import Counter from "../ui/Counter";
import { AreaChart, ProgressBar } from "../ui/Charts";
import AuroraBackground from "../AuroraBackground";

const kpis = [
  { icon: Clock, label: "Processing Time", before: 8, after: 2, suffix: "h", color: "text-brand-orange", improvement: "75% faster" },
  { icon: Target, label: "Inventory Accuracy", before: 78, after: 99, suffix: "%", color: "text-brand-success", improvement: "+21 pts" },
  { icon: Gauge, label: "Operational Efficiency", before: 42, after: 92, suffix: "%", color: "text-brand-blue", improvement: "+50 pts" },
];

export default function SuccessStory() {
  return (
    <section className="relative section-pad py-28 overflow-hidden bg-surface-violet">
      <AuroraBackground variant="mix" className="opacity-40" />
      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="chip glass mx-auto w-fit text-brand-purple">Success Story</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 font-display text-display font-semibold tracking-tight text-slate-900 text-balance">
              From Chaos to <span className="gradient-text">Clarity.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 text-lg text-slate-600">
              A Surabaya food distributor transformed their operations in 6 months.
            </p>
          </Reveal>
        </div>

        {/* Timeline before/after */}
        <Reveal delay={0.2}>
          <div className="mt-16 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
            {/* Before card */}
            <div className="rounded-4xl border border-rose-200 bg-white/60 p-7 backdrop-blur-xl">
              <span className="chip bg-rose-100 text-rose-600">
                <TrendingDown className="h-3.5 w-3.5" /> Before
              </span>
              <h3 className="mt-4 font-display text-2xl font-semibold text-slate-900">
                Spreadsheets everywhere.
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                14 separate Excel files, 3 disconnected apps, end-of-month reports took 8 hours.
              </p>
              <div className="mt-5 space-y-3">
                {[
                  { l: "Manual data entry", v: 90 },
                  { l: "Report generation", v: 85 },
                  { l: "Error rate", v: 22 },
                ].map((b, i) => (
                  <div key={b.l}>
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>{b.l}</span><span className="font-semibold text-rose-500">{b.v}%</span>
                    </div>
                    <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-rose-400 to-orange-400"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${b.v}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* After card */}
            <div className="relative rounded-4xl gradient-border bg-gradient-to-br from-brand-blue/8 to-brand-purple/8 p-7 backdrop-blur-xl shadow-glass-lg">
              <span className="chip bg-brand-success/15 text-brand-success">
                <TrendingUp className="h-3.5 w-3.5" /> After ALURE FLOW
              </span>
              <h3 className="mt-4 font-display text-2xl font-semibold text-slate-900">
                One system. Realtime everything.
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Unified ERP, automated reporting, live dashboards accessible from any device.
              </p>
              <div className="mt-5 rounded-2xl bg-white/60 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-700">Monthly Revenue Growth</span>
                  <span className="chip bg-brand-success/10 text-brand-success text-[10px]">+184%</span>
                </div>
                <AreaChart
                  height={120}
                  points={[20, 35, 28, 50, 45, 68, 62, 82, 78, 95, 90, 110]}
                  stroke="#22C55E"
                  fill="#22C55E"
                  className="mt-2"
                />
              </div>
            </div>
          </div>
        </Reveal>

        {/* KPI counters */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {kpis.map((k, i) => (
            <Reveal key={k.label} delay={i * 0.1}>
              <div className="rounded-4xl glass-card p-7">
                <div className="flex items-center justify-between">
                  <div className={`grid h-12 w-12 place-items-center rounded-2xl bg-slate-50 ${k.color}`}>
                    <k.icon className="h-6 w-6" />
                  </div>
                  <span className="chip bg-brand-success/10 text-brand-success text-[10px]">{k.improvement}</span>
                </div>
                <p className="mt-4 text-xs font-medium uppercase tracking-wide text-slate-400">{k.label}</p>
                <div className="mt-2 flex items-end gap-3">
                  <div>
                    <span className="text-xs text-slate-400">Before</span>
                    <p className="font-display text-2xl font-bold text-slate-400 line-through">
                      <Counter to={k.before} suffix={k.suffix} />
                    </p>
                  </div>
                  <ArrowRight className="mb-2 h-4 w-4 text-slate-300" />
                  <div>
                    <span className="text-xs text-slate-500">After</span>
                    <p className={`font-display text-3xl font-bold ${k.color}`}>
                      <Counter to={k.after} suffix={k.suffix} />
                    </p>
                  </div>
                </div>
                <ProgressBar value={(k.after / (k.before + k.after)) * 100} color="#22C55E" className="mt-4" />
              </div>
            </Reveal>
          ))}
        </div>

        {/* Realtime dashboard mini */}
        <Reveal delay={0.2}>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-4xl bg-slate-950 p-7 text-white">
            <div className="flex items-center gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-success/20">
                <LayoutDashboard className="h-6 w-6 text-brand-success" />
              </div>
              <div>
                <p className="font-display text-xl font-semibold">Realtime Dashboard Deployed</p>
                <p className="text-sm text-white/60">Live across 4 warehouses, 2 branch offices, 1 mobile fleet.</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              {[
                { v: 4, l: "Warehouses" },
                { v: 184, l: "Users" },
                { v: 99.9, l: "Uptime %", d: 1 },
              ].map((s) => (
                <div key={s.l} className="text-center">
                  <p className="font-display text-2xl font-bold text-brand-success">
                    <Counter to={s.v} decimals={s.d || 0} />
                  </p>
                  <p className="text-[10px] text-white/50">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
