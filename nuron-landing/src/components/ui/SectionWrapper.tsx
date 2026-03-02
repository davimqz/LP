import React from "react";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  bg?: "white" | "light" | "dark";
}

/**
 * Consistent section wrapper — applies section padding (96/64/48px responsive)
 * and optional background color.
 */
export default function SectionWrapper({
  children,
  className,
  id,
  bg = "white",
}: SectionWrapperProps) {
  const bgMap = {
    white: "bg-bg-main",
    light: "bg-bg-section",
    dark: "bg-bg-dark text-white",
  };

  return (
    <section id={id} className={cn("section-padding", bgMap[bg], className)}>
      <div className="container-main">{children}</div>
    </section>
  );
}
