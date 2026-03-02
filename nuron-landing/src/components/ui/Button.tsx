"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

/**
 * Primary CTA and secondary button component.
 *
 * Spec:
 * - Primary: filled #6C3AED, white text, glow shadow, 12px radius
 * - Secondary: outline with primary border, transparent bg
 * - Ghost: no border, subtle hover background
 * - Sizes: sm (px-4 py-2), md (px-6 py-3), lg (px-8 py-4)
 */
export default function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-semibold rounded-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer select-none whitespace-nowrap";

  const variants = {
    primary: "",
    secondary: "",
    ghost:
      "text-neutral-mid hover:text-primary hover:bg-bg-section active:scale-[0.97]",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-[0.9375rem]",
    lg: "px-8 py-4 text-base",
  };

  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      style={
        variant === "primary"
          ? { background: "var(--color-primary)", color: "white", boxShadow: "var(--shadow-button-glow)" }
          : variant === "secondary"
          ? { borderColor: "var(--color-primary)", color: "var(--color-primary)", background: "transparent" }
          : undefined
      }
      {...props}
    >
      {children}
    </button>
  );
}
