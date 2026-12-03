import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CalendarList } from "@/components/calendar-list";
import { whatsappLink } from "@/lib/content";

export const metadata: Metadata = {
  title: "Agenda de encontros 2027",
  description: "Agenda em construção do Núcleo Vértegra: imersão de planejamento e workshop de PGRS previstos para janeiro de 2027. Consulte datas e detalhes.",
};

export default function CalendarPage() {
  return <><Header calendar /><main id="conteudo"><section className="calendar-hero"><div className="container"><Link className="text-link" href="/">Voltar à imersão</Link><p className="eyebrow">NÚCLEO VÉRTEGRA · AGENDA EM CONSTRUÇÃO</p><h1>Um ano para aprender.<br /><span>E avançar junto.</span></h1><p>Treinamentos, workshops e encontros para abrir perspectivas e fortalecer o seu próximo ciclo.</p><span className="calendar-year" aria-hidden="true">2027</span></div></section><section className="section calendar-content" aria-label="Calendário de treinamentos"><div className="container"><div className="calendar-heading"><div><p className="eyebrow">OS PRÓXIMOS ENCONTROS</p><h2>Começamos por janeiro.</h2></div><p>As datas abaixo são previstas. Consulte a equipe antes de se organizar ou realizar um pagamento.</p></div><CalendarList /><div className="upcoming-months"><span className="eyebrow">FEVEREIRO A DEZEMBRO</span><h2>A agenda continua crescendo.</h2><p>Os próximos temas e datas ainda serão definidos. Fale com o Núcleo para saber das novidades.</p><a href={whatsappLink("Olá! Gostaria de saber sobre os próximos treinamentos e workshops de 2027 do Núcleo Vértegra.")} className="button button-outline" target="_blank" rel="noopener noreferrer">Consultar a agenda<span className="sr-only"> (abre em nova aba)</span></a></div></div></section></main><Footer /></>;
}
