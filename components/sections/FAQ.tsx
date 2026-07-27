"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import Reveal from "../ui/Reveal";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "How long does it take to build a custom ERP?",
    a: "A typical implementation runs 3–6 months depending on scope. We use phased delivery, so you see working modules within the first month. Complex multi-warehouse rollouts may extend to 9 months.",
  },
  {
    q: "What's the investment for a custom ERP?",
    a: "Every system is scoped to your operations, so pricing follows your requirements. We offer transparent milestone-based pricing—no per-seat traps. Book a consultation for a tailored estimate.",
  },
  {
    q: "Do you migrate data from our existing systems?",
    a: "Yes. We've migrated data from Excel, legacy ERPs, accounting apps, and custom databases. Migration is part of the Go Live phase, with parallel-run validation to ensure zero data loss.",
  },
  {
    q: "Can the ERP integrate with our accounting software?",
    a: "Absolutely. We build API integrations with popular accounting platforms (Accurate, Jurnal, SAP, Oracle) plus custom connectors for anything else your stack requires.",
  },
  {
    q: "Do you provide training for our team?",
    a: "Yes—role-based training is a dedicated phase before Go Live. We deliver on-site sessions, video guides, and a knowledge base. Every user is confident before the system goes live.",
  },
  {
    q: "What happens after Go Live?",
    a: "Continuous Support. We run quarterly reviews, evolve features as you grow, and provide priority support. Your ERP is a living system, not a one-time project.",
  },
  {
    q: "Is the system mobile-friendly?",
    a: "Every module ships responsive on web, plus dedicated mobile apps for field sales and warehouse teams. Barcode scanning, offline mode, and route tracking included.",
  },
  {
    q: "Where is ALURE FLOW based?",
    a: "Surabaya, Indonesia. We serve distribution companies nationwide and across Southeast Asia, with on-site engagement for discovery and training phases.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative section-pad py-28 overflow-hidden bg-surface-amber">
      <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-brand-orange/10 blur-3xl" />
      <div className="container-x relative">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          {/* left intro */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <span className="chip glass w-fit text-brand-orange">FAQ</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-5 font-display text-display font-semibold tracking-tight text-slate-900 text-balance">
                Questions, <span className="gradient-text-warm">Answered.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-4 text-slate-600">
                Still curious? Our team is one message away.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <a href="#cta" className="btn-primary mt-6">
                Talk to Us
              </a>
            </Reveal>
          </div>

          {/* accordion */}
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <div
                  className={cn(
                    "overflow-hidden rounded-3xl glass-card transition-shadow duration-300",
                    open === i && "shadow-glass-lg"
                  )}
                >
                  <button
                    onClick={() => setOpen(open === i ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-lg font-semibold text-slate-900">{f.q}</span>
                    <motion.span
                      animate={{ rotate: open === i ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className={cn(
                        "grid h-8 w-8 flex-none place-items-center rounded-full transition-colors",
                        open === i ? "bg-brand-primary text-white" : "bg-slate-100 text-slate-600"
                      )}
                    >
                      <Plus className="h-4 w-4" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="px-6 pb-5 text-slate-600 leading-relaxed">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
