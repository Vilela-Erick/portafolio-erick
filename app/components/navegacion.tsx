"use client";

import { useRef } from "react";
import Link from "next/link";
import type { Curriculum } from "../contenido";
import { SelectorCV } from "./selector-cv";

export function Navegacion({ cv, hasContact }: { cv: Curriculum; hasContact: boolean }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);
  const links = (
    <>
      <Link href="/#proyectos">Proyectos</Link>
      <Link href="/#tecnologias">Tecnologías</Link>
      <Link href="/biblioteca-tecnica">Biblioteca técnica</Link>
      {hasContact && <Link href="/#contacto">Contacto</Link>}
      <SelectorCV cv={cv} navbar />
    </>
  );

  return (
    <>
      <nav className="nav-escritorio" aria-label="Navegación principal">{links}</nav>
      <details
        ref={menu}
        className="nav-movil"
        onKeyDown={(event) => {
          if (event.key === "Escape" && menu.current?.open) {
            menu.current.open = false;
            trigger.current?.focus();
          }
        }}
      >
        <summary ref={trigger}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          Menú
        </summary>
        <nav
          aria-label="Navegación principal"
          onClick={(event) => {
            const link = event.target instanceof Element ? event.target.closest("a") : null;
            if (!menu.current || !link) return;
            menu.current.open = false;
            if (link.hasAttribute("download")) trigger.current?.focus();
          }}
        >
          {links}
        </nav>
      </details>
    </>
  );
}
