"use client";

import React from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeader from "@/components/ui/SectionHeader";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Button from "@/components/ui/Button";
import { Check, X, ArrowRight } from "lucide-react";

const comparisonRows = [
  {
    feature: "Atendimento 24/7",
    competitor: "Horário comercial apenas",
    nuron: "Sempre disponível",
    nuronWins: true,
  },
  {
    feature: "Agendamento automático",
    competitor: "Manual ou com limitações",
    nuron: "Totalmente automatizado",
    nuronWins: true,
  },
  {
    feature: "Conversa natural",
    competitor: "Menus e opções fixas",
    nuron: "Entende contexto",
    nuronWins: true,
  },
  {
    feature: "FAQ integrado",
    competitor: "Precisa configurar separado",
    nuron: "Já incluído",
    nuronWins: true,
  },
  {
    feature: "Configuração",
    competitor: "Complexa e demorada",
    nuron: "Rápida e simples",
    nuronWins: true,
  },
  {
    feature: "Custo mensal",
    competitor: "Alto para recursos completos",
    nuron: "Justo e acessível",
    nuronWins: true,
  },
  {
    feature: "Suporte",
    competitor: "Limitado ou pago extra",
    nuron: "Humano e dedicado",
    nuronWins: true,
  },
];

/**
 * Comparison Table — Wireframe: nuron vs competitors grid
 *
 * Layout:
 * - Section header
 * - Responsive table / card grid
 * - Green checks for nuron, red X for competitors
 */
export default function ComparisonSection() {
  return (
    <SectionWrapper id="compare" bg="white">
      <ScrollReveal>
        <SectionHeader
          overline="COMPARAÇÃO"
          title="O que nos torna diferentes"
          description="Veja como nossa solução se compara com outras opções do mercado. Criamos algo pensado de verdade para clínicas, sem complicação."
        />
      </ScrollReveal>

      <ScrollReveal delay={0.2}>
        <div className="overflow-x-auto">
          <div className="max-w-4xl mx-auto border border-neutral-700/40 rounded-none overflow-hidden shadow-sm">
            <table className="w-full border-collapse table-fixed">
              <thead>
                <tr className="">
                  <th className="w-1/2 py-4 px-6 text-center text-sm font-semibold text-neutral-900">
                    Recurso
                  </th>
                  <th className="w-1/4 py-4 px-6 text-center text-sm font-semibold text-neutral-700 bg-white border-l border-neutral-200">
                    Outros
                  </th>
                  <th className="w-1/4 py-4 px-6 text-center text-sm font-semibold text-neutral-700 bg-white border-l border-neutral-200">
                    <div className="inline-flex items-center justify-center gap-2">
                      <span className="sr-only">OdontoFlow</span>
                      <span className="text-sm font-semibold">OdontoFlow</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, idx) => (
                  <tr
                    key={idx}
                    className="border-b border-neutral-700/30"
                  >
                    <td className="py-4 px-6 text-sm font-medium text-neutral-900 text-center">
                      {row.feature}
                    </td>
                    <td className="py-4 px-6 text-center bg-white text-neutral-700 border-l border-neutral-200">
                      <span className="inline-flex items-center gap-2 text-sm">
                        <X className="h-4 w-4 text-neutral-400" strokeWidth={2} />
                        {row.competitor}
                      </span>
                    </td>
                    <td className="py-0 px-0 text-center align-middle border-l border-neutral-200">
                      <div className="py-4 px-6 bg-white text-neutral-700 inline-flex items-center justify-center gap-2">
                        <Check className="h-4 w-4 text-primary" strokeWidth={2} />
                        <span className="text-sm font-medium">{row.nuron}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.4}>
        <div className="mt-10 text-center">
          <Button variant="primary" size="md">
            Experimentar gratuitamente
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </ScrollReveal>
    </SectionWrapper>
  );
}
