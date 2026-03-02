"use client";

import React from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeader from "@/components/ui/SectionHeader";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Button from "@/components/ui/Button";
import { Workflow, Bot, Plug, ArrowRight } from "lucide-react";

const features = [
  {
    icon: Workflow,
    overline: "ATENDIMENTO AUTOMATIZADO",
    title: "Seus pacientes nunca ficam sem resposta",
    description:
      "Nossa secretária virtual atende chamadas e mensagens 24 horas por dia, 7 dias por semana. Agendamentos, reagendamentos e cancelamentos acontecem automaticamente, sem que você precise mover um dedo.",
    ctaText: "Conhecer o atendimento",
    imageUrl: "/Flow1.png",
    imageAlt: "Interface de atendimento automático",
    reverse: false,
    useRealImage: true,
  },
  {
    icon: Bot,
    overline: "CONVERSA NATURAL E INTELIGENTE",
    title: "Como ter uma secretária de verdade",
    description:
      "Seus pacientes conversam naturalmente, fazem perguntas e recebem respostas instantâneas. O sistema entende o contexto, responde dúvidas frequentes e conduz o agendamento de forma humanizada e acolhedora.",
    ctaText: "Ver como funciona",
    imageAlt: "Conversa com paciente",
    reverse: true,
    useRealImage: false,
  },
  {
    icon: Plug,
    overline: "CONFIGURAÇÃO SIMPLES",
    title: "Pronto para usar em minutos",
    description:
      "Sem complicação, sem instalação complexa. Você configura os horários disponíveis, define suas preferências e pronto. O sistema já começa a atender e organizar sua agenda de forma inteligente.",
    ctaText: "Começar agora",
    imageUrl: "/Setup.png",
    imageAlt: "Configuração simplificada",
    reverse: false,
    useRealImage: true,
  },
];

/**
 * Detailed Feature Blocks — Wireframe: alternating text + visuals
 *
 * Layout:
 * - Each block: 2-column grid (text | image), alternating direction
 * - Overline label, H2 title, body text, CTA link
 * - Large illustration placeholder on opposite side
 */
export default function DetailedFeatures() {
  return (
    <SectionWrapper id="features" bg="white">
      {features.map((feature, idx) => (
        <div key={idx} className={idx > 0 ? "mt-24 lg:mt-32" : ""}>
          <ScrollReveal>
            <div
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                feature.reverse ? "lg:direction-rtl" : ""
              }`}
            >
              {/* Text side */}
              <div className={feature.reverse ? "lg:order-2" : ""}>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                  <span className="text-xs font-semibold tracking-[0.12em] uppercase text-neutral-mid">
                    {feature.overline}
                  </span>
                </div>
                <h2 className="text-[clamp(1.875rem,3.5vw,3rem)] font-bold leading-[1.15] tracking-[-0.015em] text-neutral-dark">
                  {feature.title}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-neutral-mid max-w-lg">
                  {feature.description}
                </p>
                <Button variant="primary" size="md" className="mt-6">
                  {feature.ctaText}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>

              {/* Image */}
              <div className={feature.reverse ? "lg:order-1" : ""}>
                {feature.useRealImage ? (
                  <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden border border-neutral-light shadow-lg">
                    <img 
                      src={feature.imageUrl} 
                      alt={feature.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : feature.icon === Bot ? (
                  // AI/Bot visual representation
                  <div className="aspect-[4/3] w-full rounded-2xl bg-gradient-to-br from-primary/10 via-accent/10 to-bg-section border border-neutral-light shadow-lg p-8 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent" />
                    <div className="relative z-10 space-y-4 w-full max-w-md">
                      {/* Chat bubbles */}
                      <div className="flex justify-end">
                        <div className="bg-primary text-white px-4 py-3 rounded-2xl rounded-tr-sm max-w-[70%] text-sm shadow-md">
                          Como automatizar envio de emails?
                        </div>
                      </div>
                      <div className="flex justify-start">
                        <div className="bg-white border border-neutral-light px-4 py-3 rounded-2xl rounded-tl-sm max-w-[80%] text-sm shadow-md">
                          <div className="flex items-center gap-2 mb-1">
                            <Bot className="h-4 w-4 text-primary" />
                            <span className="font-semibold text-neutral-dark">IA Assistant</span>
                          </div>
                          Vou criar um fluxo automático para você. Conecte sua caixa de email e defina os gatilhos...
                        </div>
                      </div>
                      <div className="flex justify-end">
                        <div className="bg-primary text-white px-4 py-3 rounded-2xl rounded-tr-sm max-w-[60%] text-sm shadow-md">
                          Perfeito! 🚀
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  // Integrations grid visual
                  <div className="aspect-[4/3] w-full rounded-2xl bg-gradient-to-br from-bg-section via-primary/5 to-accent/10 border border-neutral-light shadow-lg p-8 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0">
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
                    </div>
                    <div className="relative z-10 grid grid-cols-3 gap-4 w-full max-w-sm">
                      {[1,2,3,4,5,6,7,8,9].map((i) => (
                        <div 
                          key={i}
                          className="aspect-square bg-white rounded-xl border border-neutral-light shadow-sm flex items-center justify-center hover:shadow-md transition-shadow"
                        >
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-light flex items-center justify-center">
                            <Plug className="h-4 w-4 text-white" strokeWidth={2} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </ScrollReveal>
        </div>
      ))}
    </SectionWrapper>
  );
}
