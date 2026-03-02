import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  overline?: string;
  title: string;
  description?: string;
  centered?: boolean;
  className?: string;
}

/**
 * Reusable section header with optional overline label,
 * title (H2), and description paragraph.
 */
export default function SectionHeader({
  overline,
  title,
  description,
  centered = true,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("max-w-3xl mb-12", centered && "mx-auto text-center", className)}>
      {overline && (
        <div className={cn("mb-4 inline-flex items-center gap-2", centered && "justify-center")}>
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
          <span className="text-xs font-semibold tracking-[0.12em] uppercase text-neutral-mid">{overline}</span>
        </div>
      )}
      <h2 className="text-[clamp(1.875rem,3.5vw,3rem)] font-bold leading-[1.15] tracking-[-0.015em] text-neutral-dark">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lg leading-relaxed text-neutral-mid">
          {description}
        </p>
      )}
    </div>
  );
}
