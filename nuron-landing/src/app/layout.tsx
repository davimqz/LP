import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ClientDomCleanup from "@/components/ui/ClientDomCleanup";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "OdontoFlow — Secretariado Eletrônico para Clínicas",
  description:
    "Atendimento automatizado 24 horas para seu consultório. Agendamento, reagendamento e cancelamento de consultas com conversa natural e inteligente. Seu consultório sempre disponível para seus pacientes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body suppressHydrationWarning className={`${inter.variable} antialiased`}>
        <ClientDomCleanup />
        {children}
      </body>
    </html>
  );
}
