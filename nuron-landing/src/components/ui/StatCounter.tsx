"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface StatCounterProps {
  value: string;
  label: string;
  description: string;
  className?: string;
}

/**
 * Statistic counter component for the metrics / trust section.
 *
 * Spec:
 * - Large prominent value in gradient text
 * - Label below in semibold
 * - Short description in muted text
 */
export default function StatCounter({
  value,
  label,
  description,
  className,
}: StatCounterProps) {
  return (
    <div className={cn("text-center", className)}>
      <p className="text-gradient text-[clamp(2.5rem,5vw,4rem)] font-bold leading-none tracking-tight">
        {value}
      </p>
      <p className="mt-2 text-lg font-semibold text-neutral-dark">{label}</p>
      <p className="mt-1 text-sm leading-relaxed text-neutral-mid max-w-xs mx-auto">
        {description}
      </p>
    </div>
  );
}
