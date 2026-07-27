"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

/* ---------- Animated Bar Chart ---------- */
export function BarChart({
  data,
  className,
  colors = ["#3B82F6", "#06B6D4", "#7C3AED", "#14B8A6", "#F97316", "#22C55E"],
  height = 120,
}: {
  data: number[];
  className?: string;
  colors?: string[];
  height?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const max = Math.max(...data);
  return (
    <div ref={ref} className={cn("flex items-end gap-2", className)} style={{ height }}>
      {data.map((v, i) => (
        <motion.div
          key={i}
          initial={{ height: 0 }}
          animate={inView ? { height: `${(v / max) * 100}%` } : { height: 0 }}
          transition={{ duration: 0.9, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 rounded-t-md rounded-b-sm"
          style={{ background: `linear-gradient(180deg, ${colors[i % colors.length]}, ${colors[i % colors.length]}66)` }}
        />
      ))}
    </div>
  );
}

/* ---------- Animated Line / Area Chart (SVG) ---------- */
export function AreaChart({
  points = [12, 28, 20, 40, 32, 55, 48, 70, 62, 85],
  stroke = "#3B82F6",
  fill = "#3B82F6",
  className,
  height = 120,
}: {
  points?: number[];
  stroke?: string;
  fill?: string;
  className?: string;
  height?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const w = 320;
  const h = height;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const step = w / (points.length - 1);
  const coords = points.map((p, i) => [i * step, h - ((p - min) / (max - min || 1)) * (h - 20) - 10]);
  const line = coords.map((c, i) => `${i === 0 ? "M" : "L"}${c[0]},${c[1]}`).join(" ");
  const area = `${line} L${w},${h} L0,${h} Z`;

  return (
    <svg ref={ref} viewBox={`0 0 ${w} ${h}`} className={cn("w-full", className)} style={{ height }} preserveAspectRatio="none">
      <defs>
        <linearGradient id={`grad-${stroke}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={fill} stopOpacity="0.35" />
          <stop offset="100%" stopColor={fill} stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={area}
        fill={`url(#grad-${stroke})`}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.3 }}
      />
      <motion.path
        d={line}
        fill="none"
        stroke={stroke}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
        transition={{ duration: 1.6, ease: "easeInOut" }}
      />
      {coords.map((c, i) => (
        <motion.circle
          key={i}
          cx={c[0]}
          cy={c[1]}
          r={3}
          fill="#fff"
          stroke={stroke}
          strokeWidth={2}
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ delay: 0.8 + i * 0.05 }}
        />
      ))}
    </svg>
  );
}

/* ---------- Donut Chart ---------- */
export function DonutChart({
  segments,
  size = 120,
  thickness = 14,
  className,
}: {
  segments: { value: number; color: string }[];
  size?: number;
  thickness?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const total = segments.reduce((s, x) => s + x.value, 0);
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  let acc = 0;
  return (
    <svg ref={ref} width={size} height={size} className={className}>
      <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#eef2f7" strokeWidth={thickness} />
        {segments.map((s, i) => {
          const len = (s.value / total) * c;
          const dash = `${len} ${c - len}`;
          const offset = -acc;
          acc += len;
          return (
            <motion.circle
              key={i}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={s.color}
              strokeWidth={thickness}
              strokeLinecap="round"
              strokeDasharray={dash}
              strokeDashoffset={offset}
              initial={{ strokeDasharray: `0 ${c}` }}
              animate={inView ? { strokeDasharray: dash } : {}}
              transition={{ duration: 1.2, delay: i * 0.15, ease: "easeInOut" }}
            />
          );
        })}
      </g>
    </svg>
  );
}

/* ---------- Progress Bar ---------- */
export function ProgressBar({
  value,
  color = "#3B82F6",
  className,
  label,
}: {
  value: number;
  color?: string;
  className?: string;
  label?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  return (
    <div ref={ref} className={cn("space-y-1.5", className)}>
      {label && (
        <div className="flex justify-between text-xs font-medium text-slate-500">
          <span>{label}</span>
          <span>{value}%</span>
        </div>
      )}
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}aa)` }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${value}%` } : {} }
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}
