import { cn } from "@/lib/utils";

export default function NoiseOverlay({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 noise opacity-[0.035] mix-blend-overlay", className)}
    />
  );
}
