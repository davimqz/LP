"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Quote, Star } from "lucide-react";

interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
  rating?: number;
  className?: string;
}

/**
 * Testimonial / social proof card.
 *
 * Spec:
 * - Card base style, 24px padding
 * - Quote icon top-left in primary/10
 * - 5-star rating row
 * - Quote text, name + role
 */
export default function TestimonialCard({
  quote,
  name,
  role,
  rating = 5,
  className,
}: TestimonialCardProps) {
  return (
    <div className={cn("card-base p-6 flex flex-col", className)}>
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
        <Quote className="h-5 w-5 text-primary" strokeWidth={1.5} />
      </div>
      {rating > 0 && (
        <div className="mb-3 flex gap-1">
          {Array.from({ length: rating }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-warning text-warning" />
          ))}
        </div>
      )}
      <p className="flex-1 text-base leading-relaxed text-neutral-dark italic">
        &ldquo;{quote}&rdquo;
      </p>
      <div className="mt-4 pt-4 border-t border-neutral-light">
        <p className="font-semibold text-neutral-dark">{name}</p>
        <p className="text-sm text-neutral-mid">{role}</p>
      </div>
    </div>
  );
}
