"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Search, PenTool, Code2, FlaskConical, GraduationCap, Rocket, LifeBuoy,
} from "lucide-react";
import Reveal from "../ui/Reveal";

const steps = [
  { icon: Search, title: "Discover", sub: "Business Analysis", desc: "We embed with your team to map every workflow, pain point, and opportunity.", color: "from-brand-blue to-brand-cyan" },
  { icon: PenTool, title: "System Design", sub: "Architecture & UX", desc: "Blueprints, data models, and interface prototypes that mirror your reality.", color: "from-brand-cyan to-brand-teal" },
  { icon: Code2, title: "Development", sub: "Build & Integrate", desc: "Modular engineering in sprints, with weekly demos and transparent progress.", color: "from-brand-teal to-brand-success" },
  { icon: FlaskConical, title: "Testing", sub: "QA & UAT", desc: "Rigorous automated and user acceptance testing against real scenarios.", color: "from-brand-warning to-brand-orange" },
  { icon: GraduationCap, title: "Training", sub: "Onboarding", desc: "Role-based training so every team member is confident on day one.", color: "from-brand-orange to-brand-purple" },
  { icon: Rocket, title: "Go Live", sub: "Deployment", desc: "Phased rollout with parallel-run support and zero-downtime migration.", color: "from-brand-purple to-brand-blue" },
  { icon: LifeBuoy, title: "Continuous Support", sub: "Evolve & Scale", desc: "Quarterly reviews, feature evolution, and 24/7 priority support.", color: "from-brand-blue to-brand-purple" },
];

export default function HowWeWork() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["2%", "-78%"]);

  return (
    <section id="process" ref={ref} className="relative h-[320vh] bg-surface-slate">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="section-pad">
          <div className="container-x">
            <Reveal>
              <span className="chip glass w-fit text-brand-primary">How We Work</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-5 font-display text-display font-semibold tracking-tight text-slate-900 max-w-2xl text-balance">
                A Process Engineered for <span className="gradient-text">Real Outcomes.</span>
              </h2>
            </Reveal>
          </div>
        </div>

        {/* horizontal track */}
        <motion.div style={{ x }} className="mt-12 flex gap-6 px-5 sm:px-8 lg:px-16 xl:px-24 will-change-transform">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className="relative flex h-[440px] w-[300px] flex-none flex-col justify-between rounded-4xl glass-card gradient-border p-7 sm:w-[340px]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-display text-5xl font-bold text-slate-200">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${s.color} shadow-lg`}>
                    <s.icon className="h-7 w-7 text-white" />
                  </div>
                </div>
                <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-slate-400">
                  {s.sub}
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-slate-900">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {s.desc}
                </p>
              </div>
              {/* progress connector */}
              <div className="flex items-center gap-2">
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    className={`h-full rounded-full bg-gradient-to-r ${s.color}`}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${((i + 1) / steps.length) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                  />
                </div>
                <span className="text-xs font-medium text-slate-400">
                  {i + 1}/{steps.length}
                </span>
              </div>
            </div>
          ))}
          {/* trailing CTA card */}
          <div className="flex h-[440px] w-[300px] flex-none flex-col items-start justify-center rounded-4xl bg-gradient-to-br from-brand-primary to-brand-purple p-8 text-white sm:w-[340px]">
            <h3 className="font-display text-3xl font-semibold leading-tight">
              Ready to start your transformation?
            </h3>
            <p className="mt-3 text-white/80">
              Book a free consultation and let's map your path forward.
            </p>
            <a href="#cta" className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-jakarta font-semibold text-brand-primary transition-transform hover:scale-105">
              Get Started →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
