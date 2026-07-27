"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
  glow?: boolean;
  gradientBorder?: boolean;
};

export default function GlassCard({
  children,
  className,
  tilt = false,
  glow = false,
  gradientBorder = false,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 18 });
  const sry = useSpring(ry, { stiffness: 200, damping: 18 });

  const onMove = (e: React.MouseEvent) => {
    if (!tilt) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 10);
    rx.set(-py * 10);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ rotateX: tilt ? srx : 0, rotateY: tilt ? sry : 0, transformStyle: "preserve-3d" }}
      whileHover={tilt ? { scale: 1.015 } : undefined}
      className={cn(
        "relative rounded-4xl glass-card p-6",
        glow && "hover:shadow-glow transition-shadow duration-500",
        gradientBorder && "gradient-border",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
