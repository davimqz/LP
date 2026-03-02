"use client";

import React from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeader from "@/components/ui/SectionHeader";
import StatCounter from "@/components/ui/StatCounter";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Button from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

const stats = [
  {
    value: "250K+",
    label: "Automações por Semana",
    description:
      "Milhares de fluxos de trabalho executam de forma confiável toda semana em equipes em todo o mundo.",
  },
  {
    value: "4.9/5",
    label: "Pontuação de Satisfação",
    description:
      "Elogiado por velocidade, facilidade de uso e flexibilidade com IA por mais de 10 mil usuários.",
  },
  {
    value: "98%+",
    label: "Taxa de Execução Bem-Sucedida",
    description:
      "Automações concluídas com precisão e no prazo, mesmo em escala empresarial.",
  },
];

/**
 * Stats / Metrics Section — Wireframe: big stats, trust-building
 *
 * Layout:
 * - Section header
 * - 3-column grid of StatCounter components
 * - CTA underneath
 */
export default function StatsSection() {
  return (
    <SectionWrapper id="stats" bg="white">
      <ScrollReveal>
        <SectionHeader
          overline="OS NÚMEROS"
          title="Construído para escalar, comprovado no desempenho"
          description="Por trás de cada métrica há uma equipe se movendo mais rápido — combinando automação inteligente, execução em tempo real e impacto mensurável."
        />
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
        {stats.map((stat, idx) => (
          <ScrollReveal key={idx} delay={idx * 0.15}>
            <StatCounter
              value={stat.value}
              label={stat.label}
              description={stat.description}
            />
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal delay={0.4}>
        <div className="mt-12 text-center">
          <Button variant="primary" size="md">
            Experimentar gratuitamente
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </ScrollReveal>
    </SectionWrapper>
  );
}
