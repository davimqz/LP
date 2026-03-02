"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/Button";
import { Menu, X, Zap } from "lucide-react";

const navLinks = [
  { label: "Recursos", href: "#features" },
  { label: "Benefícios", href: "#benefits" },
  { label: "Comparar", href: "#compare" },
  { label: "FAQ", href: "#faq" },
  { label: "Contato", href: "#contact" },
];

/**
 * Navbar — Wireframe: logo left, nav links center-right, primary CTA
 *
 * Spec:
 * - Fixed top, glass-morphism blur backdrop
 * - Logo: brand icon + wordmark
 * - Links: 15px, 500 weight, hover primary color
 * - CTA: primary button "Get Started"
 * - Mobile: hamburger → slide-down menu
 */
export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-neutral-light/50 bg-white/80 backdrop-blur-xl">
      <div className="container-main relative flex h-14 sm:h-16 items-center justify-center px-4 sm:px-6">
        {/* Logo */}
        <a href="#hero" className="absolute left-4 sm:left-6 flex items-center gap-1.5 sm:gap-2 group">
          <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg bg-primary shrink-0">
            <Zap className="h-4 w-4 sm:h-5 sm:w-5 text-white" strokeWidth={2} />
          </div>
          <span className="text-lg sm:text-xl font-bold tracking-tight text-neutral-dark group-hover:text-primary transition-colors">
            OdontoFlow
          </span>
        </a>

        {/* Desktop Nav - Centered */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[0.9375rem] font-medium text-neutral-mid transition-colors hover:text-primary whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="absolute right-4 sm:right-6 lg:hidden p-2 -mr-2 text-neutral-dark hover:text-primary transition-colors active:scale-95"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile dropdown */}
      <div
        className={cn(
          "lg:hidden overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] bg-white border-t border-neutral-light/50",
          mobileOpen ? "max-h-[500px] py-4" : "max-h-0 py-0"
        )}
      >
        <div className="px-4 sm:px-6 flex flex-col gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-base font-medium text-neutral-dark py-3 px-3 -mx-3 hover:text-primary hover:bg-primary/5 rounded-lg transition-all active:scale-[0.98]"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
