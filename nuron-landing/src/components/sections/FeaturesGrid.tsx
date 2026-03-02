"use client";

import React from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeader from "@/components/ui/SectionHeader";
import FeatureCard from "@/components/ui/FeatureCard";
import ScrollReveal from "@/components/ui/ScrollReveal";
import {
  Zap,
  Brain,
  Blocks,
  Code2,
  Target,
  LayoutDashboard,
} from "lucide-react";

const capabilities = [
  {
    icon: Zap,
    title: "Resposta Instantânea",
    description:
      "Seus pacientes são atendidos na hora, sem espera. Cada mensagem ou ligação recebe atenção imediata, mesmo fora do horário comercial.",
  },
  {
    icon: Brain,
    title: "Inteligência que Aprende",
    description:
      "O sistema aprende com cada conversa e se adapta ao jeito do seu consultório, tornando o atendimento cada vez mais natural e eficiente.",
  },
  {
    icon: Blocks,
    title: "Agendamento Inteligente",
    description:
      "Marca, remarca e cancela consultas automaticamente. Sua agenda sempre organizada, sem conflitos de horário ou dupla marcação.",
  },
  {
    icon: Code2,
    title: "FAQ Nativo",
    description:
      "Responde automaticamente as perguntas mais comuns dos seus pacientes. Informações sobre convênios, preparo para exames, localização e muito mais.",
  },
  {
    icon: Target,
    title: "Foco no Cuidado",
    description:
      "Enquanto o sistema cuida dos agendamentos e dúvidas rotineiras, você dedica seu tempo ao que realmente importa: seus pacientes.",
  },
  {
    icon: LayoutDashboard,
    title: "Notificações em Tempo Real",
    description:
      "Receba alertas sempre que houver um novo agendamento, cancelamento ou qualquer situação que precise da sua atenção.",
  },
];

/**
 * Features Grid — Wireframe: grid of key product capabilities
 *
 * Layout:
 * - Section header with overline
 * - 3×2 responsive grid of FeatureCards
 */
export default function FeaturesGrid() {
  return (
    <SectionWrapper id="capabilities" bg="light">
      <ScrollReveal>
        <SectionHeader
          overline="RECURSOS COMPLETOS"
          title="Tudo o que seu consultório precisa"
          description="Um sistema pensado especialmente para clínicas que querem oferecer o melhor atendimento aos pacientes, economizando tempo e recursos."
        />
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {capabilities.map((cap, idx) => (
          <ScrollReveal key={idx} delay={idx * 0.1}>
            <FeatureCard
              icon={cap.icon}
              title={cap.title}
              description={cap.description}
              className="square h-full"
            />
          </ScrollReveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
