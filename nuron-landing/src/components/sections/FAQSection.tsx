"use client";

import React from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeader from "@/components/ui/SectionHeader";
import Accordion from "@/components/ui/Accordion";
import ScrollReveal from "@/components/ui/ScrollReveal";

const faqItems = [
  {
    question: "Como funciona o agendamento automático?",
    answer:
      "Quando um paciente entra em contato, o sistema conversa naturalmente com ele, entende a necessidade, consulta sua agenda em tempo real e oferece os horários disponíveis. Após a confirmação, a consulta é marcada automaticamente e você recebe uma notificação.",
  },
  {
    question: "E se eu precisar cancelar ou alterar horários manualmente?",
    answer:
      "Você tem controle total! Pode ajustar a agenda quando quiser. O sistema identifica automaticamente os novos horários disponíveis e continua agendando normalmente. Bem simples e prático.",
  },
  {
    question: "Meus pacientes vão perceber que é um atendimento automático?",
    answer:
      "A conversa é muito natural e humanizada. Muitos pacientes nem percebem que estão falando com um assistente virtual. E o mais importante: eles são atendidos rapidamente e com atenção, que é o que realmente importa.",
  },
  {
    question: "Posso personalizar as respostas do FAQ?",
    answer:
      "Sim! Você define todas as informações do seu consultório: horários, convênios aceitos, localização, preparo para exames, políticas de cancelamento e tudo mais que seus pacientes costumam perguntar. O sistema usa essas informações nas conversas.",
  },
  {
    question: "Funciona por WhatsApp e telefone?",
    answer:
      "Sim! O sistema atende pacientes via WhatsApp, chamadas telefônicas e até por chat no seu site. Tudo integrado e sincronizado, para você não perder nenhum contato.",
  },
  {
    question: "É difícil de instalar e configurar?",
    answer:
      "Nada! Em poucos minutos você já está pronto. Basta configurar seus horários de atendimento, informar os dados do consultório e pronto. Nosso time te ajuda em todo o processo de configuração inicial.",
  },
  {
    question: "Quanto custa o serviço?",
    answer:
      "O investimento é muito acessível e cabe no orçamento de qualquer consultório. Entre em contato para conhecer o plano que melhor se encaixa na sua realidade. Não tem pegadinha ou taxas escondidas.",
  },
];

/**
 * FAQ Section — Wireframe: accordion list of common questions
 *
 * Layout:
 * - Section header
 * - Single-column accordion list, max 2xl width centered
 */
export default function FAQSection() {
  return (
    <SectionWrapper id="faq" bg="white">
      <ScrollReveal>
        <SectionHeader
          overline="DÚVIDAS FREQUENTES"
          title="Perguntas que você pode ter"
          description="Reunimos aqui as principais dúvidas sobre como o sistema funciona, quanto custa e como começar a usar."
        />
      </ScrollReveal>

      <ScrollReveal delay={0.2}>
        <div className="max-w-3xl mx-auto">
          <Accordion items={faqItems} />
        </div>
      </ScrollReveal>
    </SectionWrapper>
  );
}
