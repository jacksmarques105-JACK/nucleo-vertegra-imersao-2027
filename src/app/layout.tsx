import type { Metadata } from "next";
import { ScrollReveal } from "@/components/scroll-reveal";
import "@fontsource-variable/space-grotesk";
import "./globals.css";

const siteUrl = process.env.SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: { default: "Imersão de Planejamento 2027 | Núcleo Vértegra", template: "%s | Núcleo Vértegra" },
  description: "Dê direção ao seu próximo ciclo. Imersão de Planejamento 2027 do Núcleo Vértegra, em Niterói. Data prevista: 09 de janeiro. Turma de 13 pessoas. R$ 297.",
  robots: { index: false, follow: false },
  openGraph: {
    locale: "pt_BR",
    type: "website",
    title: "Seu próximo ano começa com direção. | Núcleo Vértegra",
    description: "Imersão de Planejamento 2027 · 09 de janeiro · Niterói, RJ · R$ 297.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body><a href="#conteudo" className="skip-link">Pular para o conteúdo</a>{children}<ScrollReveal /></body></html>;
}
