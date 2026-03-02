"use client";

import React from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import ScrollReveal from "@/components/ui/ScrollReveal";

/**
 * Contact Section — Wireframe: contact form with name, surname, email, message
 *
 * Layout: Dark background with text left, form right
 */
export default function ContactSection() {
  return (
    <SectionWrapper id="contact" bg="white">
      <ScrollReveal>
        <div className="bg-white rounded-3xl p-8 sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left side - Text */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                <span className="text-xs font-semibold tracking-[0.12em] uppercase text-neutral-mid">
                  CONTATO
                </span>
              </div>
              <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-neutral-dark mb-4">
                Fale com a gente
              </h2>
              <p className="text-lg text-neutral-mid leading-relaxed">
                Tem alguma dúvida sobre como funciona? Quer saber como podemos ajudar seu consultório? Manda uma mensagem que respondemos rapidinho.
              </p>
            </div>

            {/* Right side - Form */}
            <div>
              <form className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-dark mb-2">
                      Nome
                    </label>
                    <input
                      type="text"
                      placeholder="João"
                      className="w-full rounded-lg border border-neutral-light bg-white px-4 py-3.5 text-sm text-neutral-dark placeholder:text-neutral-mid/50 focus:outline-none focus:border-primary focus:shadow-[var(--shadow-input-focus)] transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-dark mb-2">
                      Sobrenome
                    </label>
                    <input
                      type="text"
                      placeholder="Silva"
                      className="w-full rounded-lg border border-neutral-light bg-white px-4 py-3.5 text-sm text-neutral-dark placeholder:text-neutral-mid/50 focus:outline-none focus:border-primary focus:shadow-[var(--shadow-input-focus)] transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-dark mb-2">
                    E-mail
                  </label>
                  <input
                    type="email"
                    placeholder="joao@gmail.com"
                    className="w-full rounded-lg border border-neutral-light bg-white px-4 py-3.5 text-sm text-neutral-dark placeholder:text-neutral-mid/50 focus:outline-none focus:border-primary focus:shadow-[var(--shadow-input-focus)] transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-dark mb-2">
                    Mensagem
                  </label>
                  <textarea
                    rows={6}
                    placeholder="Olá, estou procurando respostas sobre..."
                    className="w-full rounded-lg border border-neutral-light bg-white px-4 py-3.5 text-sm text-neutral-dark placeholder:text-neutral-mid/50 focus:outline-none focus:border-primary focus:shadow-[var(--shadow-input-focus)] transition-all resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-none bg-primary text-white font-semibold text-sm hover:bg-primary-light active:scale-[0.98] transition-all duration-200 shadow-[var(--shadow-button-glow)]"
                >
                  Enviar
                </button>
              </form>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </SectionWrapper>
  );
}
