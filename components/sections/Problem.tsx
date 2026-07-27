"use client";

import { motion } from "framer-motion";
import {
  FileSpreadsheet, Copy, Clock, AlertTriangle, Unlink, BarChart3,
  EyeOff, MonitorSmartphone, ArrowDown, Check,
} from "lucide-react";
import Reveal from "../ui/Reveal";

const problems = [
  { icon: FileSpreadsheet, label: "Manual Excel", color: "text-red-500", bg: "bg-red-50" },
  { icon: Copy, label: "Duplicate Data", color: "text-orange-500", bg: "bg-orange-50" },
  { icon: Clock, label: "Late Deliveries", color: "text-amber-500", bg: "bg-amber-50" },
  { icon: AlertTriangle, label: "Inventory Errors", color: "text-rose-500", bg: "bg-rose-50" },
  { icon: Unlink, label: "Disconnected Departments", color: "text-purple-500", bg: "bg-purple-50" },
  { icon: BarChart3, label: "Slow Reporting", color: "text-fuchsia-500", bg: "bg-fuchsia-50" },
  { icon: EyeOff, label: "Poor Visibility", color: "text-indigo-500", bg: "bg-indigo-50" },
  { icon: MonitorSmartphone, label: "Old Software", color: "text-slate-500", bg: "bg-slate-100" },
];

const oldProcess = ["Messy", "Disconnected", "Manual", "Slow"];
const newProcess = ["Connected", "Automatic", "Realtime", "Simple"];

export default function Problem() {
  return (
    <section className="relative section-pad py-28 overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 bg-grid-soft opacity-30" />
      <div className="absolute left-1/4 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-brand-purple/20 blur-3xl" />
      <div className="absolute right-1/4 bottom-0 h-96 w-96 translate-x-1/2 rounded-full bg-brand-blue/20 blur-3xl" />

      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="chip glass-dark mx-auto w-fit text-brand-warning border border-white/10">
              The Problem
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 font-display text-display font-semibold tracking-tight text-balance">
              Distribution Operations Shouldn't Be{" "}
              <span className="bg-gradient-to-r from-brand-warning via-brand-orange to-rose-400 bg-clip-text text-transparent">
                This Complicated.
              </span>
            </h2>
          </Reveal>
        </div>

        {/* Problems grid */}
        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {problems.map((p, i) => (
            <Reveal key={p.label} direction="scale" delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -6 }}
                className="glass-dark rounded-3xl p-5 h-full"
              >
                <div className={`grid h-11 w-11 place-items-center rounded-xl ${p.bg}`}>
                  <p.icon className={`h-5 w-5 ${p.color}`} />
                </div>
                <p className="mt-3 text-sm font-medium text-white/80">{p.label}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* Comparison */}
        <Reveal delay={0.2}>
          <div className="mt-16 grid items-center gap-6 md:grid-cols-[1fr_auto_1fr]">
            {/* Old */}
            <div className="glass-dark rounded-4xl p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-rose-300">Old Process</p>
              <div className="mt-4 space-y-2.5">
                {oldProcess.map((o, i) => (
                  <motion.div
                    key={o}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 rounded-2xl bg-rose-500/10 px-4 py-3"
                  >
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-rose-500/20 text-rose-300">
                      <AlertTriangle className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-medium text-white/90">{o}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Arrow */}
            <motion.div
              initial={{ scale: 0, rotate: -90 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
              className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-brand-blue to-brand-purple shadow-glow"
            >
              <ArrowDown className="h-7 w-7 text-white md:rotate-[-90deg]" />
            </motion.div>

            {/* New */}
            <div className="gradient-border rounded-4xl bg-gradient-to-br from-brand-blue/20 to-brand-purple/20 p-8 backdrop-blur-xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-success">ALURE FLOW</p>
              <div className="mt-4 space-y-2.5">
                {newProcess.map((n, i) => (
                  <motion.div
                    key={n}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.3 }}
                    className="flex items-center gap-3 rounded-2xl bg-brand-success/10 px-4 py-3"
                  >
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-success/20 text-brand-success">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-medium text-white">{n}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
