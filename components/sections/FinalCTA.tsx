"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import MagneticButton from "../ui/MagneticButton";
import AuroraBackground from "../AuroraBackground";
import NoiseOverlay from "../NoiseOverlay";

export default function FinalCTA() {
  return (
    <section id="cta" className="relative section-pad py-32 overflow-hidden bg-slate-950 text-white">
      <AuroraBackground variant="mix" className="opacity-60" />
      <div className="absolute inset-0 bg-grid-soft opacity-20" />
      <NoiseOverlay />

      {/* floating particles */}
      {[...Array(14)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute h-1.5 w-1.5 rounded-full bg-white/40"
          style={{
            left: `${(i * 7.3) % 100}%`,
            top: `${(i * 11.7) % 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 3 + (i % 4),
            repeat: Infinity,
            delay: i * 0.3,
          }}
        />
      ))}

      <div className="container-x relative">
        <div className="mx-auto max-w-4xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="chip glass-dark mx-auto w-fit border border-white/10 text-brand-cyan"
          >
            Let's Build Together
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[1.05] tracking-tight text-balance"
          >
            Let's Build Software That{" "}
            <span className="bg-gradient-to-r from-brand-blue via-brand-cyan to-brand-teal bg-clip-text text-transparent">
              Fits Your Business.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-white/70"
          >
            Talk with our team and discover how custom ERP can simplify your
            distribution operations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <MagneticButton as="a" href="mailto:hello@alureflow.com" className="btn-primary">
              Schedule Consultation
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton as="a" href="mailto:hello@alureflow.com" className="btn-ghost !text-white !bg-white/10 !border-white/20 hover:!bg-white/20">
              Contact Us
            </MagneticButton>
          </motion.div>

          {/* contact methods */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-14 flex flex-wrap items-center justify-center gap-8 text-sm text-white/60"
          >
            <a href="mailto:hello@alureflow.com" className="flex items-center gap-2 hover:text-white transition-colors">
              <Mail className="h-4 w-4" /> hello@alureflow.com
            </a>
            <a href="tel:+6281234567890" className="flex items-center gap-2 hover:text-white transition-colors">
              <Phone className="h-4 w-4" /> +62 812 3456 7890
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4" /> Surabaya, Indonesia
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
