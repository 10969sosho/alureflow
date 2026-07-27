"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Linkedin, Instagram, Twitter, Send } from "lucide-react";

const cols = [
  {
    title: "Company",
    links: ["About", "Why Us", "Process", "Careers", "Contact"],
  },
  {
    title: "Solutions",
    links: ["Custom ERP", "Inventory", "Warehouse", "Purchasing", "Sales & CRM", "Finance", "Business Intelligence"],
  },
  {
    title: "Industries",
    links: ["Food Distributor", "Medical", "Electrical", "Automotive", "FMCG", "Chemical", "Industrial Supply"],
  },
  {
    title: "Resources",
    links: ["Portfolio", "Case Studies", "Blog", "Documentation", "FAQ"],
  },
];

const socials = [
  { icon: Linkedin, label: "LinkedIn" },
  { icon: Instagram, label: "Instagram" },
  { icon: Twitter, label: "Twitter" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-slate-950 pt-20 pb-10 text-white">
      {/* animated gradient top border */}
      <div className="absolute inset-x-0 top-0 h-px">
        <div className="h-full w-full bg-gradient-to-r from-transparent via-brand-blue to-transparent" />
        <motion.div
          className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-brand-cyan to-transparent"
          animate={{ x: ["-100%", "400%"] }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="section-pad">
        <div className="container-x">
          {/* top: brand + newsletter */}
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
            <div>
              <a href="#top" className="flex items-center gap-2.5">
                <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-primary to-brand-purple shadow-glow">
                  <span className="font-display text-xl font-bold text-white">A</span>
                </span>
                <span className="font-display text-xl font-semibold tracking-tight">
                  ALURE<span className="text-brand-blue"> FLOW</span>
                </span>
              </a>
              <p className="mt-5 max-w-md text-white/60 leading-relaxed">
                Simplifying Complex Distribution Operations Through Intelligent
                Software. Custom ERP built around your business, not the other way around.
              </p>
              <div className="mt-5 flex items-center gap-2 text-sm text-white/50">
                <MapPin className="h-4 w-4" /> Surabaya, Indonesia
              </div>
              <div className="mt-6 flex gap-3">
                {socials.map((s) => (
                  <motion.a
                    key={s.label}
                    href="#"
                    aria-label={s.label}
                    whileHover={{ y: -4, scale: 1.1 }}
                    className="grid h-10 w-10 place-items-center rounded-xl bg-white/5 text-white/70 transition-colors hover:bg-brand-blue hover:text-white"
                  >
                    <s.icon className="h-4 w-4" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* newsletter */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-xl">
              <h4 className="font-display text-lg font-semibold">Stay in the loop</h4>
              <p className="mt-2 text-sm text-white/60">
                Insights on distribution, ERP, and digital transformation. No spam.
              </p>
              <form className="mt-5 flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <div className="relative flex-1">
                  <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                  <input
                    type="email"
                    placeholder="you@company.com"
                    className="w-full rounded-full border border-white/10 bg-white/5 py-3 pl-10 pr-4 text-sm text-white placeholder:text-white/40 focus:border-brand-blue focus:outline-none"
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="grid h-12 w-12 flex-none place-items-center rounded-full bg-gradient-to-br from-brand-primary to-brand-blue"
                  aria-label="Subscribe"
                >
                  <Send className="h-4 w-4 text-white" />
                </motion.button>
              </form>
            </div>
          </div>

          {/* link columns */}
          <div className="mt-14 grid grid-cols-2 gap-8 border-t border-white/10 pt-14 md:grid-cols-4">
            {cols.map((c) => (
              <div key={c.title}>
                <h5 className="font-display text-sm font-semibold uppercase tracking-wider text-white/40">
                  {c.title}
                </h5>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="group inline-flex items-center gap-1 text-sm text-white/70 transition-colors hover:text-white"
                      >
                        {l}
                        <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* bottom bar */}
          <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-sm text-white/40 sm:flex-row">
            <p>© {new Date().getFullYear()} ALURE FLOW. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms</a>
              <a href="#" className="hover:text-white">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
