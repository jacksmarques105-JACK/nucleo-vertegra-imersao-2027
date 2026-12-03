import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return <footer className="site-footer">
    <div className="container footer-top">
      <Link href="/" aria-label="Núcleo Vértegra, início"><Image src="/brand/logo-nucleo.jpg" width={150} height={150} className="footer-logo nucleo-footer-logo" alt="Comunidade Núcleo Vértegra" /></Link>
      <p>Conexões que fortalecem.<br />Estrutura para o próximo passo.</p>
      <div className="footer-links"><Link href="/calendario">Agenda 2027</Link><a href="https://vertegraambiental.com.br/" target="_blank" rel="noopener noreferrer">Conheça a Vértegra <span className="sr-only">(abre em nova aba)</span></a><a href="mailto:contato@vertegraambiental.com.br">Fale com a equipe</a></div>
    </div>
    <div className="container footer-bottom"><span>© 2026 Vértegra Ambiental.</span><span>Núcleo Vértegra · Aprender, conectar, avançar.</span></div>
  </footer>;
}
