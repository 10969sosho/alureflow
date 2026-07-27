"use client";

import { motion } from "framer-motion";
import { Code2, Microscope, Infinity as InfinityIcon, ArrowUpRight } from "lucide-react";
import GlassCard from "../ui/GlassCard";
import Reveal from "../ui/Reveal";
import AuroraBackground from "../AuroraBackground";

const cards = [
  {
    icon: Code2,
    title: "Custom Built ERP",
    desc: "Every business has different workflows. No one-size-fits-all software.",
    color: "from-brand-blue to-brand-cyan",
    bg: "bg-brand-blue/10",
    iconColor: "text-brand-blue",
    points: ["Tailored modules", "Your workflows", "No bloatware"],
  },
  {
    icon: Microscope,
    title: "Deep Business Analysis",
    desc: "We study your operations before writing a single line of code.",
    color: "from-brand-purple to-brand-blue",
    bg: "bg-brand-purple/10",
    iconColor: "text-brand-purple",
    points: ["On-site discovery", "Process mapping", "Stakeholder interviews"],
  },
  {
    icon: InfinityIcon,
    title: "Long-Term Partner",
    desc: "Continuous improvement after implementation.",
    color: "from-brand-teal to-brand-success",
    bg: "bg-brand-teal/10",
    iconColor: "text-brand-teal",
    points: ["Ongoing support", "Quarterly reviews", "Feature evolution"],
  },
];

export default function WhyAlureFlow() {
  return (
    <section id="why" className="relative section-pad py-28 overflow-hidden bg-surface-violet">
      <AuroraBackground variant="mix" className="opacity-40" />
      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="chip glass mx-auto w-fit text-brand-purple">
              Why ALURE FLOW
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 font-display text-display font-semibold tracking-tight text-slate-900 text-balance">
              Technology Built Around <span className="gradient-text">Your Business.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 text-lg text-slate-600">
              We don't ship software. We engineer systems shaped around the way
              you actually work.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.title} direction="up" delay={i * 0.12}>
              <GlassCard tilt glow gradientBorder className="h-full group">
                <div className={`relative grid h-14 w-14 place-items-center rounded-2xl ${c.bg}`}>
                  <c.icon className={`h-7 w-7 ${c.iconColor}`} />
                  <motion.div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${c.color} opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-40`}
                  />
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold text-slate-900">
                  {c.title}
                </h3>
                <p className="mt-3 text-slate-600 leading-relaxed">{c.desc}</p>
                <ul className="mt-5 space-y-2">
                  {c.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm text-slate-700">
                      <span className={`h-1.5 w-1.5 rounded-full bg-gradient-to-r ${c.color}`} />
                      {p}
                    </li>
                  ))}
                </ul>
                <motion.div
                  className="mt-6 flex items-center gap-1 text-sm font-semibold text-slate-900"
                  whileHover={{ x: 4 }}
                >
                  Learn more <ArrowUpRight className="h-4 w-4" />
                </motion.div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
