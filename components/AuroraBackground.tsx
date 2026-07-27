import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  variant?: "cool" | "warm" | "mix";
};

export default function AuroraBackground({ className, variant = "cool" }: Props) {
  const blobs =
    variant === "warm"
      ? [
          "from-brand-orange/40 to-brand-warning/30",
          "from-brand-purple/35 to-brand-orange/25",
          "from-brand-warning/25 to-brand-orange/30",
        ]
      : variant === "mix"
      ? [
          "from-brand-blue/40 to-brand-purple/30",
          "from-brand-cyan/35 to-brand-teal/25",
          "from-brand-purple/30 to-brand-orange/25",
        ]
      : [
          "from-brand-blue/40 to-brand-cyan/30",
          "from-brand-purple/35 to-brand-blue/25",
          "from-brand-teal/30 to-brand-cyan/25",
        ];

  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div
        className={cn(
          "absolute -top-32 -left-24 h-[42rem] w-[42rem] rounded-full bg-gradient-to-br blur-3xl opacity-70 animate-aurora",
          blobs[0]
        )}
      />
      <div
        className={cn(
          "absolute top-1/3 -right-32 h-[38rem] w-[38rem] rounded-full bg-gradient-to-br blur-3xl opacity-60 animate-aurora",
          blobs[1]
        )}
        style={{ animationDelay: "-6s" }}
      />
      <div
        className={cn(
          "absolute -bottom-40 left-1/3 h-[40rem] w-[40rem] rounded-full bg-gradient-to-br blur-3xl opacity-50 animate-aurora",
          blobs[2]
        )}
        style={{ animationDelay: "-12s" }}
      />
    </div>
  );
}
