import React from "react";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
}

/**
 * Feature card with icon, title, and description.
 *
 * Spec:
 * - 16px radius, card shadow, 1px neutral-light border
 * - 24px internal padding
 * - 48px icon container with primary/10 circle bg
 * - On hover: elevated shadow + translateY(-4px)
 */
export default function FeatureCard({
  icon: Icon,
  title,
  description,
  className,
}: FeatureCardProps) {
  const isSquare = className?.split(/\s+/).includes("square");
  const inlineStyle = isSquare ? { borderRadius: 0 } : undefined;
  return (
    <div className={cn("card-base p-6 flex flex-col justify-between h-full", className)} style={inlineStyle}>
      <div className="mb-4 flex h-12 w-12 items-center justify-center mx-auto rounded-xl bg-primary/10">
        <Icon className="h-6 w-6 text-primary" strokeWidth={1.5} />
      </div>
      <h3 className="text-[clamp(1.25rem,2vw,1.5rem)] font-semibold leading-[1.3] tracking-[-0.01em] text-neutral-dark">
        {title}
      </h3>
      <p className="mt-2 text-base leading-relaxed text-neutral-mid">
        {description}
      </p>
    </div>
  );
}
