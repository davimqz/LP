"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

interface AccordionItemProps {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItemProps[];
  className?: string;
}

function AccordionItem({ question, answer }: AccordionItemProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-neutral-light">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-5 text-left transition-colors hover:text-primary cursor-pointer"
      >
        <span className="pr-4 text-lg font-semibold text-neutral-dark">
          {question}
        </span>
        <ChevronDown
          className={cn(
            "h-5 w-5 shrink-0 text-neutral-mid transition-transform duration-300",
            open && "rotate-180 text-primary"
          )}
          strokeWidth={2}
        />
      </button>
      <div
        className={cn(
          "overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          open ? "max-h-96 pb-5" : "max-h-0"
        )}
      >
        <p className="text-base leading-relaxed text-neutral-mid">{answer}</p>
      </div>
    </div>
  );
}

/**
 * FAQ Accordion component.
 *
 * Spec:
 * - Each item expands/collapses with smooth height animation
 * - Chevron rotates 180° on open
 * - Bottom border separators
 */
export default function Accordion({ items, className }: AccordionProps) {
  return (
    <div className={cn("divide-y divide-neutral-light", className)}>
      {items.map((item, idx) => (
        <AccordionItem key={idx} question={item.question} answer={item.answer} />
      ))}
    </div>
  );
}
