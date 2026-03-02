"use client";

import React from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeader from "@/components/ui/SectionHeader";
import FeatureCard from "@/components/ui/FeatureCard";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Button from "@/components/ui/Button";
import {
  Sparkles,
  Zap,
  GitBranch,
  ClipboardList,
  PackageOpen,
  Heart,
  ArrowRight,
} from "lucide-react";

const benefits = [
  {
    icon: Sparkles,
    title: "Atendimento Humanizado",
    description:
      "Seus pacientes se sentem acolhidos e bem atendidos. A conversa é natural, educada e sempre prestativa, como uma secretária de verdade.",
  },
  {
    icon: Zap,
    title: "Disponibilidade Total",
    description:
      "Seu consultório nunca fecha. Pacientes podem agendar consultas de madrugada, nos finais de semana ou feriados. Sempre que precisarem.",
  },
  {
    icon: GitBranch,
    title: "Agenda Sempre Organizada",
    description:
      "Nunca mais se preocupe com horários conflitantes ou pacientes esquecidos. O sistema mantém tudo sob controle e avisa você quando necessário.",
  },
  {
    icon: ClipboardList,
    title: "Histórico Completo",
    description:
      "Toda interação fica registrada. Você pode revisar conversas, entender as necessidades dos pacientes e melhorar continuamente o atendimento.",
  },
  {
    icon: PackageOpen,
    title: "Economia de Tempo",
    description:
      "Pare de atender ligações e mensagens repetitivas. O sistema faz isso por você, liberando horas preciosas do seu dia para focar nos atendimentos.",
  },
  {
    icon: Heart,
    title: "Pacientes Mais Satisfeitos",
    description:
      "Atendimento rápido, sem espera, disponível quando eles precisam. Seus pacientes vão amar a facilidade e a atenção que recebem.",
  },
];

/**
 * Benefits / "Why Choose" Section
 *
 * Layout:
 * - Section header
 * - 3×2 feature card grid
 * - CTA at bottom
 */
export default function BenefitsSection() {
  return (
    <SectionWrapper id="benefits" bg="white">
      <ScrollReveal>
        <SectionHeader
          overline="BENEFÍCIOS REAIS"
          title="Por que clínicas escolhem nossa solução"
          description="Descubra como um atendimento automatizado e inteligente pode transformar a rotina do seu consultório e a experiência dos seus pacientes."
        />
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {benefits.map((b, idx) => (
          <ScrollReveal key={idx} delay={idx * 0.1}>
            <FeatureCard
              icon={b.icon}
              title={b.title}
              description={b.description}
              className="square h-full"
            />
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal delay={0.5}>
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
