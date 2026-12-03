"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function Header({ calendar = false }: { calendar?: boolean }) {
  const [open, setOpen] = useState(false);
  const links = [
    { href: calendar ? "/#imersao" : "#imersao", label: "A imersão" },
    { href: "/calendario", label: "Agenda 2027" },
    { href: calendar ? "/#duvidas" : "#duvidas", label: "Dúvidas" },
  ];
  return <header className="site-header">
    <div className="container header-inner">
      <Link href="/" className="brand" aria-label="Núcleo Vértegra, início" onClick={() => setOpen(false)}>
        <Image src="/brand/logo-nucleo.jpg" width={150} height={150} alt="Logo da comunidade Núcleo Vértegra" className="nucleo-header-logo" priority />
        <span className="nucleo-header-name">Núcleo Vértegra<span>COMUNIDADE DE EMPREENDEDORES</span></span>
      </Link>
      <nav className="desktop-nav" aria-label="Navegação principal">
        {links.map(link => <Link key={link.href} href={link.href} aria-current={calendar && link.href === "/calendario" ? "page" : undefined}>{link.label}</Link>)}
      </nav>
      <Link className="button button-small header-cta" href={calendar ? "/#inscricao" : "#inscricao"}>Quero participar</Link>
      <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={() => setOpen(!open)}>{open ? <span aria-hidden="true">×</span> : <span aria-hidden="true">☰</span>}</button>
    </div>
    <nav id="mobile-navigation" className="mobile-nav" aria-label="Navegação móvel" hidden={!open}>
      {links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
      <Link href={calendar ? "/#inscricao" : "#inscricao"} onClick={() => setOpen(false)}>Quero participar</Link>
    </nav>
  </header>;
}
