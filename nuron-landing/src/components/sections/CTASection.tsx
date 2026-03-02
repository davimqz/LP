"use client";

import React from "react";
import Button from "@/components/ui/Button";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { ArrowRight } from "lucide-react";

/**
 * Final CTA Section — Wireframe: large headline + CTA + illustration
 *
 * Layout:
 * - Dark or gradient background
 * - Big headline "Ready to change the way you automate?"
 * - Supporting text + primary CTA
 * - Bottom illustration preview
 */
export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-secondary via-primary-dark to-secondary py-24 lg:py-32">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container-main relative z-10 text-center">
        <ScrollReveal>
          <h2 className="text-[clamp(1.875rem,3.5vw,3rem)] font-bold leading-[1.15] tracking-[-0.015em] text-white max-w-3xl mx-auto">
            Pronto para transformar o atendimento do seu consultório?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/70 max-w-2xl mx-auto">
            Junte-se a dezenas de clínicas que já estão oferecendo um atendimento incrível aos pacientes, sem sobrecarregar a equipe. Começar é rápido e simples.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="mt-8 flex items-center justify-center">
              <Button
                variant="primary"
                size="lg"
                className="bg-white text-primary hover:bg-white/90 shadow-[var(--shadow-elevated)]"
              >
                Experimentar gratuitamente
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
