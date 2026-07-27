"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Package, ShoppingCart, Truck, TrendingUp, Warehouse, Users,
  Boxes, Activity, DollarSign, AlertCircle, CheckCircle2,
} from "lucide-react";
import Reveal from "../ui/Reveal";
import { AreaChart, BarChart, DonutChart, ProgressBar } from "../ui/Charts";
import Counter from "../ui/Counter";
import AuroraBackground from "../AuroraBackground";

export default function DashboardCenterpiece() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 80, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 80, damping: 18 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => { mx.set(0); my.set(0); };

  const floatT = useTransform(my, [-0.5, 0.5], [-12, 12]);
  const floatL = useTransform(mx, [-0.5, 0.5], [-12, 12]);

  return (
    <section id="dashboard" ref={ref} onMouseMove={onMove} onMouseLeave={reset} className="relative section-pad py-32 overflow-hidden bg-slate-950 text-white">
      <AuroraBackground variant="mix" className="opacity-50" />
      <div className="absolute inset-0 bg-grid-soft opacity-20" />

      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="chip glass-dark mx-auto w-fit text-brand-cyan border border-white/10">ERP Dashboard</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 font-display text-display font-semibold tracking-tight text-balance">
              One Source of Truth. <span className="bg-gradient-to-r from-brand-blue via-brand-cyan to-brand-teal bg-clip-text text-transparent">Total Clarity.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 text-lg text-white/70">
              Every department, every transaction, every metric—unified in a
              single living dashboard.
            </p>
          </Reveal>
        </div>

        {/* Centerpiece dashboard with 3D tilt */}
        <motion.div
          style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
          className="mx-auto mt-16 max-w-6xl perspective-1000"
        >
          <div className="relative">
            {/* glow base */}
            <div className="absolute -inset-4 rounded-[3rem] bg-gradient-to-r from-brand-blue/30 via-brand-purple/30 to-brand-cyan/30 blur-3xl" />

            <div className="relative grid grid-cols-12 gap-4 rounded-[2.5rem] border border-white/10 bg-slate-900/70 p-5 backdrop-blur-2xl shadow-glass-lg sm:p-6">
              {/* top bar */}
              <div className="col-span-12 flex items-center justify-between rounded-2xl bg-white/5 px-5 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <span className="h-3 w-3 rounded-full bg-red-400" />
                    <span className="h-3 w-3 rounded-full bg-amber-400" />
                    <span className="h-3 w-3 rounded-full bg-green-400" />
                  </div>
                  <span className="text-sm font-medium text-white/60">ALURE FLOW · Live Operations</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-brand-success">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-brand-success" />
                  Realtime
                </div>
              </div>

              {/* KPI row */}
              {[
                { icon: DollarSign, label: "Revenue Today", val: 482, suffix: "M", prefix: "Rp ", c: "text-brand-success", bg: "bg-brand-success/10" },
                { icon: ShoppingCart, label: "Orders", val: 1284, c: "text-brand-blue", bg: "bg-brand-blue/10" },
                { icon: Truck, label: "In Transit", val: 326, c: "text-brand-teal", bg: "bg-brand-teal/10" },
                { icon: Users, label: "Active Users", val: 184, c: "text-brand-purple", bg: "bg-brand-purple/10" },
              ].map((k, i) => (
                <motion.div
                  key={k.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="col-span-6 rounded-2xl bg-white/5 p-4 md:col-span-3"
                  style={{ transform: "translateZ(40px)" }}
                >
                  <div className={`grid h-9 w-9 place-items-center rounded-xl ${k.bg}`}>
                    <k.icon className={`h-4 w-4 ${k.c}`} />
                  </div>
                  <p className="mt-3 text-xs text-white/50">{k.label}</p>
                  <p className="font-display text-2xl font-bold text-white">
                    {k.prefix}<Counter to={k.val} suffix={k.suffix || ""} />
                  </p>
                </motion.div>
              ))}

              {/* Revenue area chart */}
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="col-span-12 rounded-2xl bg-white/5 p-5 lg:col-span-8"
                style={{ transform: "translateZ(30px)" }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-white">Revenue Analytics</p>
                    <p className="text-xs text-white/40">Last 10 periods</p>
                  </div>
                  <span className="chip bg-brand-success/15 text-brand-success">
                    <TrendingUp className="h-3.5 w-3.5" /> +24.8%
                  </span>
                </div>
                <AreaChart height={160} stroke="#3B82F6" fill="#3B82F6" className="mt-4" />
              </motion.div>

              {/* Donut */}
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="col-span-12 rounded-2xl bg-white/5 p-5 lg:col-span-4"
                style={{ transform: "translateZ(50px)" }}
              >
                <p className="text-sm font-semibold text-white">Sales Mix</p>
                <div className="mt-3 flex items-center gap-4">
                  <DonutChart
                    size={110}
                    thickness={14}
                    segments={[
                      { value: 45, color: "#3B82F6" },
                      { value: 30, color: "#7C3AED" },
                      { value: 25, color: "#14B8A6" },
                    ]}
                  />
                  <div className="space-y-2 text-xs">
                    {[
                      { c: "#3B82F6", l: "Wholesale", v: 45 },
                      { c: "#7C3AED", l: "Retail", v: 30 },
                      { c: "#14B8A6", l: "B2B", v: 25 },
                    ].map((s) => (
                      <div key={s.l} className="flex items-center gap-2 text-white/70">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.c }} />
                        {s.l} <span className="font-bold text-white">{s.v}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Bar chart */}
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="col-span-12 rounded-2xl bg-white/5 p-5 md:col-span-7"
              >
                <p className="text-sm font-semibold text-white">Warehouse Throughput</p>
                <BarChart height={130} data={[40, 65, 50, 80, 55, 90, 70, 95, 60, 85, 75, 100]} className="mt-4" />
              </motion.div>

              {/* Inventory status */}
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="col-span-12 rounded-2xl bg-white/5 p-5 md:col-span-5"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-white">Inventory Health</p>
                  <Boxes className="h-4 w-4 text-brand-purple" />
                </div>
                <div className="mt-4 space-y-3">
                  <ProgressBar label="In Stock" value={82} color="#22C55E" />
                  <ProgressBar label="Low Stock" value={12} color="#FACC15" />
                  <ProgressBar label="Out of Stock" value={6} color="#F97316" />
                </div>
              </motion.div>

              {/* Delivery + alerts */}
              <motion.div
                style={{ x: floatL, y: floatT }}
                className="col-span-12 rounded-2xl bg-white/5 p-5 md:col-span-7"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-white">Delivery Tracking</p>
                  <Truck className="h-4 w-4 text-brand-teal" />
                </div>
                <div className="mt-3 space-y-2">
                  {[
                    { id: "TRK-1842", route: "Surabaya → Jakarta", status: "On route", pct: 72, c: "text-brand-success" },
                    { id: "TRK-1843", route: "Malang → Bali", status: "Delivered", pct: 100, c: "text-brand-teal" },
                    { id: "TRK-1844", route: "Solo → Semarang", status: "Loading", pct: 15, c: "text-brand-warning" },
                  ].map((d) => (
                    <div key={d.id} className="flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2.5">
                      <Package className="h-4 w-4 text-white/40" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-white">{d.id}</span>
                          <span className={`font-semibold ${d.c}`}>{d.status}</span>
                        </div>
                        <p className="text-[10px] text-white/40">{d.route}</p>
                        <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-white/10">
                          <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-brand-teal to-brand-cyan"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${d.pct}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Alerts */}
              <motion.div
                style={{ x: floatT, y: floatL }}
                className="col-span-12 rounded-2xl bg-white/5 p-5 md:col-span-5"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-white">Live Alerts</p>
                  <Activity className="h-4 w-4 text-brand-orange" />
                </div>
                <div className="mt-3 space-y-2">
                  {[
                    { icon: AlertCircle, t: "Low stock: SKU-2841", c: "text-brand-warning", bg: "bg-brand-warning/10" },
                    { icon: CheckCircle2, t: "PO-2842 approved", c: "text-brand-success", bg: "bg-brand-success/10" },
                    { icon: AlertCircle, t: "Delay risk: TRK-1844", c: "text-brand-orange", bg: "bg-brand-orange/10" },
                    { icon: CheckCircle2, t: "Invoice INV-9921 paid", c: "text-brand-teal", bg: "bg-brand-teal/10" },
                  ].map((a, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-2.5 rounded-xl bg-white/5 px-3 py-2.5"
                    >
                      <span className={`grid h-7 w-7 place-items-center rounded-lg ${a.bg}`}>
                        <a.icon className={`h-3.5 w-3.5 ${a.c}`} />
                      </span>
                      <span className="text-xs text-white/80">{a.t}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Floating mini cards */}
            <motion.div
              style={{ x: floatL, y: floatT }}
              className="absolute -left-8 top-1/3 hidden w-44 animate-float rounded-3xl border border-white/10 bg-slate-900/80 p-4 backdrop-blur-xl xl:block"
            >
              <div className="flex items-center gap-2">
                <Warehouse className="h-4 w-4 text-brand-cyan" />
                <span className="text-xs font-semibold text-white">Warehouse A</span>
              </div>
              <p className="mt-2 font-display text-2xl font-bold text-white">
                <Counter to={98.6} decimals={1} suffix="%" />
              </p>
              <p className="text-[10px] text-white/40">Capacity used</p>
            </motion.div>

            <motion.div
              style={{ x: floatT, y: floatL }}
              className="absolute -right-8 top-1/4 hidden w-44 animate-float-slow rounded-3xl border border-white/10 bg-slate-900/80 p-4 backdrop-blur-xl xl:block"
            >
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-brand-success" />
                <span className="text-xs font-semibold text-white">Efficiency</span>
              </div>
              <p className="mt-2 font-display text-2xl font-bold text-white">
                <Counter to={3.2} decimals={1} suffix="x" />
              </p>
              <p className="text-[10px] text-white/40">vs. last year</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
