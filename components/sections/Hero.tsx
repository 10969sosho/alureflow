"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  Package,
  ShoppingCart,
  Truck,
  TrendingUp,
  Warehouse,
  Boxes,
  CheckCircle2,
  Activity,
} from "lucide-react";
import MagneticButton from "../ui/MagneticButton";
import AuroraBackground from "../AuroraBackground";
import NoiseOverlay from "../NoiseOverlay";
import { AreaChart, DonutChart, ProgressBar } from "../ui/Charts";
import Counter from "../ui/Counter";

const headlineWords = [
  "Custom", "ERP", "That", "Makes",
  "Distribution", "Businesses", "Run", "Smarter.",
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    mx.set(px);
    my.set(py);
  };

  const tx1 = useTransform(sx, (v) => v * -18);
  const ty1 = useTransform(sy, (v) => v * -18);
  const tx2 = useTransform(sx, (v) => v * -32);
  const ty2 = useTransform(sy, (v) => v * -32);
  const tx3 = useTransform(sx, (v) => v * 22);
  const ty3 = useTransform(sy, (v) => v * 22);
  const tx4 = useTransform(sx, (v) => v * 40);
  const ty4 = useTransform(sy, (v) => v * 40);

  return (
    <section
      id="top"
      ref={ref}
      onMouseMove={onMove}
      className="relative min-h-screen overflow-hidden pt-28 pb-16 section-pad"
    >
      <AuroraBackground variant="mix" />
      <div className="absolute inset-0 bg-grid opacity-60 mask-fade-b" />
      <NoiseOverlay />

      <div className="container-x relative grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
        {/* LEFT */}
        <div className="relative z-10 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="chip glass w-fit text-brand-primary"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-success opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-success" />
            </span>
            Technology Partner for Distribution Companies
          </motion.div>

          <h1 className="mt-6 font-display text-hero font-semibold leading-[1.04] tracking-tight text-slate-900 text-balance">
            {headlineWords.map((w, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className={`mr-[0.28em] inline-block ${["Distribution", "Businesses"].includes(w) ? "gradient-text" : ""}`}
              >
                {w}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600"
          >
            We build intelligent business software tailored to your operational
            workflows—helping distributors simplify processes, improve
            visibility, and accelerate growth.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton as="a" href="#cta" className="btn-primary">
              Book Free Consultation
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton as="a" href="#portfolio" className="btn-ghost">
              View Portfolio
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="mt-12 grid max-w-md grid-cols-3 gap-6"
          >
            {[
              { v: 120, s: "+", l: "ERP Systems Built" },
              { v: 98, s: "%", l: "Client Retention" },
              { v: 8, s: "+", l: "Years Experience" },
            ].map((st) => (
              <div key={st.l}>
                <div className="font-display text-3xl font-bold text-slate-900">
                  <Counter to={st.v} suffix={st.s} />
                </div>
                <div className="mt-1 text-xs font-medium text-slate-500">{st.l}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — floating dashboard */}
        <div className="relative h-[520px] sm:h-[600px] lg:h-[640px] perspective-1000">
          {/* placeholder, filled by HeroDashboard below */}
          <HeroDashboard
            layers={[
              { x: tx1, y: ty1 },
              { x: tx2, y: ty2 },
              { x: tx3, y: ty3 },
              { x: tx4, y: ty4 },
            ]}
          />
        </div>
      </div>

      {/* scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-9 w-6 items-start justify-center rounded-full border-2 border-slate-300 p-1.5">
          <span className="h-2 w-1 rounded-full bg-brand-primary animate-scroll-dot" />
        </div>
      </motion.div>
    </section>
  );
}

function HeroDashboard({
  layers,
}: {
  layers: { x: any; y: any }[];
}) {
  return (
    <>
      {/* Main dashboard panel */}
      <motion.div
        style={{ x: layers[0].x, y: layers[0].y }}
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-1/2 top-1/2 w-[88%] -translate-x-1/2 -translate-y-1/2"
      >
        <div className="glass-card gradient-border overflow-hidden p-0 shadow-glass-lg">
          {/* top bar */}
          <div className="flex items-center gap-2 border-b border-white/40 bg-white/40 px-5 py-3">
            <div className="flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-amber-400" />
              <span className="h-3 w-3 rounded-full bg-green-400" />
            </div>
            <div className="ml-3 flex items-center gap-2 text-xs font-medium text-slate-500">
              <Warehouse className="h-3.5 w-3.5 text-brand-primary" />
              alureflow.app/dashboard
            </div>
          </div>
          {/* body */}
          <div className="space-y-4 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Total Revenue</p>
                <p className="font-display text-2xl font-bold text-slate-900">
                  Rp <Counter to={4.82} decimals={1} suffix="B" />
                </p>
              </div>
              <span className="chip bg-brand-success/10 text-brand-success">
                <TrendingUp className="h-3.5 w-3.5" /> +18.4%
              </span>
            </div>
            <AreaChart height={110} />
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Package, label: "Orders", val: 1284, c: "text-brand-blue" },
                { icon: Boxes, label: "Stock", val: 8420, c: "text-brand-purple" },
                { icon: Truck, label: "Delivery", val: 326, c: "text-brand-teal" },
              ].map((k) => (
                <div key={k.label} className="rounded-2xl bg-white/60 p-3">
                  <k.icon className={`h-4 w-4 ${k.c}`} />
                  <p className="mt-2 font-display text-lg font-bold text-slate-900">
                    <Counter to={k.val} />
                  </p>
                  <p className="text-[10px] font-medium text-slate-500">{k.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating inventory card top-left */}
      <motion.div
        style={{ x: layers[1].x, y: layers[1].y }}
        initial={{ opacity: 0, x: -30, y: -20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="absolute left-0 top-4 w-44 animate-float"
      >
        <div className="glass-card p-3.5 shadow-glass">
          <div className="flex items-center gap-2">
            <div className="grid h-7 w-7 place-items-center rounded-lg bg-brand-purple/15">
              <Boxes className="h-3.5 w-3.5 text-brand-purple" />
            </div>
            <span className="text-xs font-semibold text-slate-700">Inventory</span>
          </div>
          <p className="mt-2 font-display text-xl font-bold text-slate-900">
            <Counter to={98.6} decimals={1} suffix="%" />
          </p>
          <p className="text-[10px] text-slate-500">Accuracy rate</p>
          <ProgressBar value={98} color="#7C3AED" className="mt-2" />
        </div>
      </motion.div>

      {/* Floating purchase order card bottom-left */}
      <motion.div
        style={{ x: layers[2].x, y: layers[2].y }}
        initial={{ opacity: 0, x: 30, y: 30 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.8, delay: 1.05 }}
        className="absolute bottom-8 left-2 w-48 animate-float-slow"
      >
        <div className="glass-card p-3.5 shadow-glass">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="grid h-7 w-7 place-items-center rounded-lg bg-brand-orange/15">
                <ShoppingCart className="h-3.5 w-3.5 text-brand-orange" />
              </div>
              <span className="text-xs font-semibold text-slate-700">Purchase Orders</span>
            </div>
            <span className="h-2 w-2 rounded-full bg-brand-success" />
          </div>
          <div className="mt-2 space-y-1.5">
            {["PO-2841 Received", "PO-2842 Pending", "PO-2843 Approved"].map((t, i) => (
              <div key={t} className="flex items-center gap-1.5 text-[10px] text-slate-600">
                <CheckCircle2 className={`h-3 w-3 ${i === 1 ? "text-brand-warning" : "text-brand-success"}`} />
                {t}
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Floating donut chart top-right */}
      <motion.div
        style={{ x: layers[3].x, y: layers[3].y }}
        initial={{ opacity: 0, x: 30, y: -20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="absolute right-0 top-8 animate-float"
      >
        <div className="glass-card flex items-center gap-3 p-3.5 shadow-glass">
          <DonutChart
            size={72}
            thickness={10}
            segments={[
              { value: 45, color: "#3B82F6" },
              { value: 30, color: "#7C3AED" },
              { value: 25, color: "#14B8A6" },
            ]}
          />
          <div>
            <p className="text-[10px] font-medium text-slate-500">Sales by Channel</p>
            <p className="font-display text-base font-bold text-slate-900">3 Channels</p>
            <p className="flex items-center gap-1 text-[10px] text-brand-success">
              <Activity className="h-3 w-3" /> Realtime
            </p>
          </div>
        </div>
      </motion.div>

      {/* Floating delivery tracker bottom-right */}
      <motion.div
        style={{ x: layers[0].x, y: layers[0].y }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.35 }}
        className="absolute bottom-2 right-2 w-44 animate-float-slow"
      >
        <div className="glass-card p-3.5 shadow-glass">
          <div className="flex items-center gap-2">
            <div className="grid h-7 w-7 place-items-center rounded-lg bg-brand-teal/15">
              <Truck className="h-3.5 w-3.5 text-brand-teal" />
            </div>
            <span className="text-xs font-semibold text-slate-700">Delivery Live</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-[10px] text-slate-600">
            <span>On route</span>
            <span className="font-bold text-slate-900">12 / 18</span>
          </div>
          <ProgressBar value={66} color="#14B8A6" className="mt-1.5" />
        </div>
      </motion.div>
    </>
  );
}
