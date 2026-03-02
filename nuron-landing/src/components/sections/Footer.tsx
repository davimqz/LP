"use client";

import React from "react";
import { Zap, Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  pages: [
    { label: "Recursos", href: "#features" },
    { label: "Comparar", href: "#compare" },
    { label: "Depoimentos", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
    { label: "Contato", href: "#contact" },
  ],
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com/" },
    { label: "Instagram", href: "https://instagram.com/" },
  ],
  legal: [
    { label: "Termos de Serviço", href: "#" },
    { label: "Política de Privacidade", href: "#" },
  ],
};

/**
 * Footer — Wireframe: logo, nav links, newsletter, contact info, legal
 *
 * Layout:
 * - 4-column grid: Brand + newsletter | Pages | Socials | Contact
 * - Bottom bar: copyright + legal links
 */
export default function Footer() {
  return (
    <footer className="bg-bg-dark text-white">
      <div className="container-main py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand (newsletter removed per request) */}
          <div className="lg:col-span-1">
            <a href="#hero" className="flex items-center gap-2 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Zap className="h-5 w-5 text-white" strokeWidth={2} />
              </div>
              <span className="text-xl font-bold tracking-tight">OdontoFlow</span>
            </a>
            <p className="text-sm text-white/50 mb-6 max-w-xs">
              Construa Qualquer Coisa. Receba dicas e truques de automação — fique ligado nas nossas
              novidades e atualizações.
            </p>
          </div>

          {/* Pages */}
          <div>
            <h4 className="text-sm font-semibold text-white/80 mb-4 uppercase tracking-wider">
              Páginas
            </h4>
            <ul className="space-y-2">
              {footerLinks.pages.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/50 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="text-sm font-semibold text-white/80 mb-4 uppercase tracking-wider">
              Redes Sociais
            </h4>
            <ul className="space-y-2">
              {footerLinks.socials.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/50 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white/80 mb-4 uppercase tracking-wider">
              Contato
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-white/50">
                <Mail className="h-4 w-4 text-primary shrink-0" strokeWidth={1.5} />
                hello@odontoflow.com
              </li>
              <li className="flex items-center gap-2 text-sm text-white/50">
                <Phone className="h-4 w-4 text-primary shrink-0" strokeWidth={1.5} />
                +55 (81) 91234-5678
              </li>
              <li className="flex items-center gap-2 text-sm text-white/50">
                <MapPin className="h-4 w-4 text-primary shrink-0" strokeWidth={1.5} />
                Recife - PE
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/40">
            © {new Date().getFullYear()} OdontoFlow Private Ltd. Todos os Direitos Reservados.
          </p>
          <div className="flex gap-4">
            {footerLinks.legal.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs text-white/40 hover:text-white/70 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
