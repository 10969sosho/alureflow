"use client";

import { motion } from "framer-motion";
import { X, Check, Lock, Zap, Boxes, Plug, ArrowRight } from "lucide-react";
import Reveal from "../ui/Reveal";
import Counter from "../ui/Counter";

const generic = [
  { label: "Fixed workflow", ok: false },
  { label: "Unused features", ok: false },
  { label: "Hard to adapt", ok: false },
  { label: "Limited integration", ok: false },
  { label: "Generic reports", ok: false },
  { label: "Per-seat pricing", ok: false },
];

const custom = [
  { label: "Built around your business", ok: true },
  { label: "Scalable architecture", ok: true },
  { label: "Fully integrated", ok: true },
  { label: "Efficient & lean", ok: true },
  { label: "Custom analytics", ok: true },
  { label: "Transparent pricing", ok: true },
];

export default function WhyCustomERP() {
  return (
    <section className="relative section-pad py-28 overflow-hidden bg-surface-amber">
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-brand-orange/15 blur-3xl" />
      <div className="absolute left-0 bottom-0 h-96 w-96 rounded-full bg-brand-purple/10 blur-3xl" />

      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="chip glass mx-auto w-fit text-brand-orange">Why Custom ERP</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 font-display text-display font-semibold tracking-tight text-slate-900 text-balance">
              Generic Software Fits Everyone.{" "}
              <span className="gradient-text-warm">Custom ERP Fits You.</span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 md:items-center">
          {/* Generic */}
          <Reveal direction="right">
            <div className="relative rounded-4xl border border-slate-200 bg-white/60 p-8 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <span className="chip bg-slate-100 text-slate-500">
                  <Lock className="h-3.5 w-3.5" /> Generic Software
                </span>
                <span className="font-display text-4xl font-bold text-slate-300">01</span>
              </div>
              <div className="mt-6 space-y-2.5">
                {generic.map((g, i) => (
                  <motion.div
                    key={g.label}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3"
                  >
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-red-100 text-red-500">
                      <X className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm font-medium text-slate-600 line-through decoration-red-300">
                      {g.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Custom */}
          <Reveal direction="left" delay={0.15}>
            <div className="relative rounded-4xl gradient-border bg-gradient-to-br from-white/80 to-brand-blue/5 p-8 backdrop-blur-xl shadow-glass-lg">
              <div className="flex items-center justify-between">
                <span className="chip bg-brand-success/15 text-brand-success">
                  <Zap className="h-3.5 w-3.5" /> ALURE FLOW ERP
                </span>
                <span className="font-display text-4xl font-bold text-brand-blue/30">02</span>
              </div>
              <div className="mt-6 space-y-2.5">
                {custom.map((c, i) => (
                  <motion.div
                    key={c.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 + 0.2 }}
                    className="flex items-center gap-3 rounded-2xl bg-brand-success/8 px-4 py-3"
                  >
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-success/20 text-brand-success">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm font-semibold text-slate-900">{c.label}</span>
                  </motion.div>
                ))}
              </div>
              <motion.div
                className="mt-6 flex items-center gap-2 text-sm font-semibold text-brand-primary"
                whileHover={{ x: 4 }}
              >
                Built for you, not for everyone <ArrowRight className="h-4 w-4" />
              </motion.div>
            </div>
          </Reveal>
        </div>

        {/* Bottom stats */}
        <Reveal delay={0.3}>
          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { icon: Boxes, v: 3, s: "x", l: "Faster Operations" },
              { icon: Plug, v: 99, s: "%", l: "Integration Coverage" },
              { icon: Zap, v: 60, s: "%", l: "Less Manual Work" },
              { icon: ArrowRight, v: 100, s: "%", l: "Fit to Your Workflow" },
            ].map((s, i) => (
              <motion.div
                key={s.l}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-3xl glass-card p-6 text-center"
              >
                <s.icon className="mx-auto h-6 w-6 text-brand-orange" />
                <p className="mt-3 font-display text-3xl font-bold text-slate-900">
                  <Counter to={s.v} suffix={s.s} />
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500">{s.l}</p>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
