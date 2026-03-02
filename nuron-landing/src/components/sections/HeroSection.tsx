"use client";

import React from "react";
import Button from "@/components/ui/Button";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { ArrowRight } from "lucide-react";

// WhatsApp Icon Component
const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

/**
 * Hero Section — Wireframe: large headline, supporting text,
 * primary CTA + secondary CTA, hero illustration, trust bar
 *
 * Layout:
 * - Centered text block
 * - H1: large bold, gradient highlight word
 * - Subtitle: 18px muted body
 * - Two buttons: "Start now for free" + "Watch demo"
 * - Trust bar: "Trusted by awesome brands" + logo row
 * - Hero image with rounded corners + shadow
 */
export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24"
      style={{
        backgroundImage: `url('/background.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Dark overlay to ensure text contrast on top of background image */}
      <div className="absolute inset-0 bg-black/30" aria-hidden />
      {/* Gradient background accent */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full bg-gradient-to-br from-primary/10 via-accent/5 to-transparent blur-3xl" />
      </div>

      <div className="container-main relative z-10 text-center">
        {/* Badge */}
        <ScrollReveal delay={0}>
          <div className="inline-flex items-center gap-2 mb-8 px-3 py-1 rounded bg-white">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs text-primary font-semibold">Atendimento inteligente para clínicas</span>
          </div>
        </ScrollReveal>

        {/* Headline */}
        <ScrollReveal delay={0.1}>
          <h1 className="text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.08] tracking-[-0.02em] text-white max-w-4xl mx-auto">
            Seu consultório sempre disponível,{" "}
            <span className="text-gradient">24 horas por dia</span>
          </h1>
        </ScrollReveal>

        {/* Subtitle */}
        <ScrollReveal delay={0.2}>
          <p className="mt-6 text-lg lg:text-xl leading-relaxed text-white/90 max-w-2xl mx-auto">
            Secretariado eletrônico inteligente que agenda, reagenda e cancela consultas para você. Seus pacientes são atendidos a qualquer momento, enquanto você foca no que realmente importa: cuidar deles.
          </p>
        </ScrollReveal>

        {/* CTAs */}
        <ScrollReveal delay={0.3}>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="primary" size="lg">
              Marcar uma chamada
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="ghost" size="lg" className="bg-white text-primary border border-white/20">
              <WhatsAppIcon className="mr-2 h-4 w-4 text-primary" />
              Falar com o nosso time
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
