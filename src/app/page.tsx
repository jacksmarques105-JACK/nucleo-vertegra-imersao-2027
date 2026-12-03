import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Icon } from "@/components/icons";
import { CompassBackground } from "@/components/compass-background";
import { LavaBackground } from "@/components/lava-background";
import { event, questions } from "@/lib/content";

const themes = [
  { icon: "compass" as const, title: "Olhar com clareza", text: "O que fez sentido no último ciclo? O que pede mudança? Abra espaço para olhar para o negócio além das urgências do dia a dia.", tag: "PONTO DE PARTIDA" },
  { icon: "layers" as const, title: "Escolher o essencial", text: "Nem tudo pode ser prioridade. Coloque em perspectiva as metas, os desafios e as decisões que merecem sua atenção em 2027.", tag: "FOCO E PRIORIDADES" },
  { icon: "seed" as const, title: "Dar direção à ação", text: "Aproxime as intenções da rotina: pense nos próximos passos, no que acompanhar e em como sustentar o planejamento ao longo do ano.", tag: "PRÓXIMO CICLO" },
];

export default function Home() {
  return <>
    <Header />
    <main id="conteudo">
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow hero-eyebrow"><span className="line" /> UM ENCONTRO DA COMUNIDADE NÚCLEO VÉRTEGRA</div>
            <h1 id="hero-title">Imersão de<br />Planejamento<br /><span>2027.</span></h1>
            <p className="hero-subtitle">Seu próximo ano merece direção.<br />E boas conexões.</p>
            <p className="hero-description">Uma pausa para olhar para o seu negócio, escolher prioridades e pensar o futuro ao lado de quem também quer avançar.</p>
            <div className="hero-actions"><a href="#inscricao" className="button">Quero fazer parte</a><a href="#imersao" className="text-link">Conhecer a imersão</a></div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-caption"><span>NÚCLEO VÉRTEGRA</span><span>PRÓXIMO CICLO</span></div>
            <div className="year-sculpture"><Image src="/brand/leaf-veins.jpg" alt="" fill priority sizes="(max-width: 760px) 90vw, 46vw" className="leaf-image" /><LavaBackground /><span className="year-top">09</span><span className="year-bottom event-month">JAN</span></div>
            <div className="art-footer"><span>CRIAR RAÍZES.<br />ABRIR CAMINHOS.</span><span className="art-flower">✳</span><span>09 JAN<br />NITERÓI · RJ</span></div>
          </div>
        </div>
        <div className="container event-strip">
          <div className="event-fact"><Icon name="calendar" /><div><span className="fact-label">RESERVE A DATA</span><strong>09 de janeiro de 2027</strong><small>Data prevista</small></div></div>
          <div className="event-fact"><Icon name="pin" /><div><span className="fact-label">PRESENCIAL</span><strong>Niterói, RJ</strong><small>Endereço e horário a confirmar</small></div></div>
          <div className="event-fact"><Icon name="people" /><div><span className="fact-label">UMA TURMA PRÓXIMA</span><strong>13 participantes</strong><small>Consulte vagas disponíveis</small></div></div>
          <div className="event-fact price-fact"><div><span className="fact-label">INVESTIMENTO POR PESSOA</span><strong>R$ 297<span>,00</span></strong></div></div>
        </div>
      </section>

      <section className="section intro-section" id="imersao" aria-labelledby="intro-title">
        <CompassBackground />
        <div className="container intro-grid">
          <div><p className="eyebrow">ESPAÇO PARA O QUE IMPORTA</p><h2 id="intro-title">Antes de acelerar,<br />escolha <span className="olive-text">para onde.</span></h2></div>
          <div className="intro-copy"><p>Entre entregas, decisões e compromissos, é fácil deixar o planejamento para depois. E começar mais um ano respondendo apenas ao que aparece.</p><p>A Imersão de Planejamento 2027 é um convite do Núcleo Vértegra para sair um pouco da rotina e colocar o próximo ciclo em perspectiva. Com proximidade, troca e espaço para pensar.</p><p className="intro-highlight">Para quem está chegando agora.<br />Para quem quer começar com intenção.</p></div>
        </div>
      </section>

      <section className="section journey-section" id="proposta" aria-labelledby="journey-title">
        <div className="container">
          <div className="section-heading"><div><p className="eyebrow">A PROPOSTA DO ENCONTRO</p><h2 id="journey-title">Menos metas soltas.<br /><span className="olive-text">Mais sentido no caminho.</span></h2></div><p>Três perspectivas para orientar a conversa sobre o seu próximo ano. A programação detalhada será confirmada pela organização.</p></div>
          <div className="journey-grid">{themes.map(theme => <article className="journey-item" key={theme.title}><div className="journey-icon"><Icon name={theme.icon} width="30" height="32" /></div><span className="micro-label">{theme.tag}</span><h3>{theme.title}</h3><p>{theme.text}</p></article>)}</div>
          <div className="notion-note"><Image className="notion-official-icon" src="/brand/notion.svg" alt="" width={45} height={45} /><div><h3>Um lugar para organizar o que vem depois.</h3><p>A proposta inclui um blueprint de planejamento no Notion. Material final e acesso a confirmar com a equipe.</p></div></div>
        </div>
      </section>

      <section className="community-section" aria-labelledby="community-title"><div className="container community-grid"><div className="community-visual" aria-hidden="true"><div className="connection-circle circle-one" /><div className="connection-circle circle-two" /><div className="connection-center"><span>NÚCLEO</span><strong>vértegra</strong><span>CONEXÕES QUE FORTALECEM</span></div><span className="orbit-label label-one">IDEIAS</span><span className="orbit-label label-two">PESSOAS</span><span className="orbit-label label-three">PRÓXIMOS PASSOS</span></div><div className="community-copy"><p className="eyebrow">VOCÊ NÃO PRECISA PENSAR TUDO SOZINHO</p><h2 id="community-title">O planejamento é seu.<br />A troca faz parte.</h2><p>Uma turma pequena abre espaço para conversas mais próximas. Para ouvir outras perspectivas, compartilhar desafios e conhecer pessoas que também estão construindo seus negócios.</p><p>O encontro recebe novos participantes do Núcleo Vértegra. Você pode chegar com perguntas, ideias e vontade de começar.</p><a href="#inscricao" className="button button-outline">Quero me aproximar do Núcleo</a></div></div></section>

      <section className="section brand-section brand-photo-section" aria-labelledby="brand-title"><Image src="/brand/mesa-conexoes.jpg" alt="" fill sizes="100vw" className="brand-background-photo" /><div className="container brand-grid"><div><p className="eyebrow">QUEM CONECTA ESSE ENCONTRO</p><h2 id="brand-title">Um convite do<br /><span className="olive-text">Núcleo Vértegra.</span></h2><p>O Núcleo leva a identidade da Vértegra para um espaço de conexões e desenvolvimento. Conheça também a atuação da marca em consultoria ambiental e sustentabilidade.</p><a className="text-link dark-link" href="https://vertegraambiental.com.br/" target="_blank" rel="noopener noreferrer">Conheça a Vértegra <span className="sr-only">(abre em nova aba)</span></a></div><figure className="testimonial"><span className="quote-mark" aria-hidden="true">“</span><blockquote>A consultoria não é só técnica, ela pensa junto com a empresa.</blockquote><figcaption><strong>Milleny Costa Bezerra</strong><span>Consultora Ambiental no MA/PI</span></figcaption><p className="testimonial-context">Relato sobre a consultoria ambiental da Vértegra, publicado no <a href="https://vertegraambiental.com.br/" target="_blank" rel="noopener noreferrer">site institucional<span className="sr-only"> (abre em nova aba)</span></a>.</p></figure></div></section>

      <section className="section enrollment-section" id="inscricao" aria-labelledby="enrollment-title"><div className="container enrollment-grid"><div className="enrollment-copy"><p className="eyebrow">SEU PRÓXIMO PASSO</p><h2 id="enrollment-title">Dê espaço ao ano<br />que você quer <span>construir.</span></h2><p>Comece pela conversa. Conheça os detalhes da imersão e veja como participar desta turma do Núcleo Vértegra.</p><ul className="simple-list"><li><Icon name="check" /> Encontro presencial em Niterói</li><li><Icon name="check" /> Turma de até 13 pessoas</li><li><Icon name="check" /> Aberto a novos participantes do Núcleo</li></ul></div><div className="enrollment-card"><p className="eyebrow">IMERSÃO DE PLANEJAMENTO 2027</p><div className="card-date"><Icon name="calendar" /><span>09 de janeiro · Niterói, RJ</span></div><div className="price"><span>R$</span> 297<small>,00</small></div><p className="price-caption">Investimento por pessoa</p><a className="button enrollment-button" href={event.contactUrl} target="_blank" rel="noopener noreferrer">Quero me inscrever<span className="sr-only"> (abre em nova aba)</span></a><p className="enrollment-disclaimer">A equipe enviará o link de pagamento e as orientações de acesso. A inscrição será confirmada após o pagamento.</p><div className="confirmation-note">Data prevista. Endereço, horário e condições de pagamento e cancelamento devem ser confirmados com a organização.</div></div></div></section>

      <section className="section faq-section" id="duvidas" aria-labelledby="faq-title"><div className="container faq-grid"><div><p className="eyebrow">ANTES DE PARTICIPAR</p><h2 id="faq-title">Boas perguntas.<br /><span className="olive-text">Respostas claras.</span></h2><p>Ficou alguma dúvida? A equipe do Núcleo pode ajudar você a decidir.</p><a className="text-link dark-link" href={event.contactUrl} target="_blank" rel="noopener noreferrer">Conversar com a equipe<span className="sr-only"> (abre em nova aba)</span></a></div><div className="faq-list">{questions.map(item => <details key={item.question} name="faq"><summary>{item.question}<span className="faq-symbol" aria-hidden="true" /></summary><p>{item.answer}</p></details>)}</div></div></section>

      <section className="calendar-callout"><div className="container calendar-callout-inner"><div><p className="eyebrow">CONTINUE EM MOVIMENTO</p><h2>Um encontro é só o começo.</h2><p>Conheça a agenda de treinamentos e workshops do Núcleo para 2027.</p></div><Link href="/calendario" className="button button-dark">Explorar agenda 2027</Link></div></section>
    </main>
    <Footer />
    <div className="mobile-enroll"><div><small>IMERSÃO 2027</small><strong>R$ 297</strong></div><a href="#inscricao" className="button button-small">Quero participar</a></div>
  </>;
}
