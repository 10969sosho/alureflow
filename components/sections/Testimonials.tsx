"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "../ui/Reveal";

const testimonials = [
  {
    name: "Budi Santoso",
    role: "CEO",
    company: "PT Sumber Makmur Jaya",
    avatar: "BS",
    color: "from-brand-blue to-brand-cyan",
    quote: "ALURE FLOW didn't just build software—they rebuilt how our entire distribution works. We cut processing time by 75% in the first quarter.",
  },
  {
    name: "Linda Wijaya",
    role: "Operational Manager",
    company: "CV Nusantara Distribusi",
    avatar: "LW",
    color: "from-brand-purple to-brand-blue",
    quote: "The dashboard is alive. I can see every warehouse, every order, every delivery in realtime. No more guessing, no more spreadsheets.",
  },
  {
    name: "Ahmad Fauzi",
    role: "Warehouse Manager",
    company: "PT Sinar Logistik",
    avatar: "AF",
    color: "from-brand-teal to-brand-success",
    quote: "Inventory accuracy jumped from 78% to 99%. The team finally trusts the system. That trust changed everything.",
  },
  {
    name: "Rina Hartono",
    role: "Finance Manager",
    company: "PT Cahaya Abadi",
    avatar: "RH",
    color: "from-brand-orange to-brand-warning",
    quote: "Month-end closing used to take a week. Now it's a day. The accounting integration is flawless.",
  },
  {
    name: "Dimas Pratama",
    role: "Director",
    company: "PT Global Distribusi",
    avatar: "DP",
    color: "from-brand-cyan to-brand-purple",
    quote: "What sets them apart is the analysis phase. They understood our business better than we did before writing a single line.",
  },
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);

  const go = useCallback((n: number) => {
    setDir(n > 0 ? 1 : -1);
    setIdx((p) => (p + n + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const t = setInterval(() => go(1), 6000);
    return () => clearInterval(t);
  }, [go]);

  const t = testimonials[idx];

  return (
    <section className="relative section-pad py-28 overflow-hidden bg-surface-cyan">
      <div className="absolute left-1/4 top-10 h-72 w-72 rounded-full bg-brand-purple/15 blur-3xl" />
      <div className="absolute right-1/4 bottom-10 h-72 w-72 rounded-full bg-brand-blue/15 blur-3xl" />

      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="chip glass mx-auto w-fit text-brand-purple">Client Stories</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 font-display text-display font-semibold tracking-tight text-slate-900 text-balance">
              Trusted by Distributors Who <span className="gradient-text">Demand More.</span>
            </h2>
          </Reveal>
        </div>

        <div className="relative mx-auto mt-14 max-w-3xl">
          <div className="relative min-h-[320px]">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={idx}
                custom={dir}
                initial={{ opacity: 0, x: dir * 60, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: dir * -60, scale: 0.96 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-4xl glass-card gradient-border p-8 sm:p-10"
              >
                <Quote className="absolute right-8 top-8 h-12 w-12 text-slate-100" />
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-brand-warning text-brand-warning" />
                  ))}
                </div>
                <p className="mt-5 font-display text-xl font-medium leading-relaxed text-slate-800 sm:text-2xl text-balance">
                  "{t.quote}"
                </p>
                <div className="mt-7 flex items-center gap-4">
                  <div className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${t.color} font-display font-bold text-white`}>
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{t.name}</p>
                    <p className="text-sm text-slate-500">{t.role} · {t.company}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* controls */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={() => go(-1)}
              className="grid h-11 w-11 place-items-center rounded-full glass hover:scale-110 transition-transform"
              aria-label="Previous"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDir(i > idx ? 1 : -1); setIdx(i); }}
                  className={`h-2 rounded-full transition-all ${i === idx ? "w-8 bg-brand-primary" : "w-2 bg-slate-300"}`}
                  aria-label={`Go to ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={() => go(1)}
              className="grid h-11 w-11 place-items-center rounded-full glass hover:scale-110 transition-transform"
              aria-label="Next"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
