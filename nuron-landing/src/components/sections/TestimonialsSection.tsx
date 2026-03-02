"use client";

import React from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeader from "@/components/ui/SectionHeader";
import TestimonialCard from "@/components/ui/TestimonialCard";
import ScrollReveal from "@/components/ui/ScrollReveal";

const testimonials = [
  {
    quote:
      "Esta plataforma transformou completamente a forma como nossa equipe aborda a automação. O que costumava levar horas de configuração manual agora acontece em alguns prompts, e a IA realmente entende nossos fluxos de trabalho.",
    name: "Kenji S.",
    role: "Líder de Produto @ Cozyvest",
    rating: 5,
  },
  {
    quote:
      "Consolidamos três ferramentas diferentes em uma após a mudança. A execução em tempo real e o painel unificado sozinhos economizaram horas significativas por semana em toda a equipe de engenharia.",
    name: "Maria L.",
    role: "Chefe de Operações @ Clearstack",
    rating: 5,
  },
  {
    quote:
      "A configuração em linguagem natural é revolucionária. Eu apenas descrevo o que preciso e o sistema constrói. Nossos membros de equipe não técnicos agora estão criando automações sofisticadas de forma independente.",
    name: "Alex R.",
    role: "CTO @ Buildwave",
    rating: 5,
  },
];

/**
 * Testimonials Section — Wireframe: grid with quotes and pictures
 *
 * Layout:
 * - Section header with overline
 * - 3-column responsive grid of TestimonialCards
 */
export default function TestimonialsSection() {
  return (
    <SectionWrapper id="testimonials" bg="light">
      <ScrollReveal>
        <SectionHeader
          overline="FEEDBACK DA COMUNIDADE"
          title="Amado por equipes que automatizam com inteligência"
          description="Veja o que as equipes estão dizendo sobre o uso de automação orientada por IA para economizar tempo, otimizar o trabalho e construir mais rápido."
        />
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((t, idx) => (
          <ScrollReveal key={idx} delay={idx * 0.15}>
            <TestimonialCard
              quote={t.quote}
              name={t.name}
              role={t.role}
              rating={t.rating}
            />
          </ScrollReveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
