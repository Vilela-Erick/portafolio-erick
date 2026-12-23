"use client";

import { useEffect, useRef } from "react";
import type { Curriculum } from "../contenido";
import { Icono } from "./icono";

export function SelectorCV({ cv, navbar = false }: { cv: Curriculum; navbar?: boolean }) {
  const selector = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);

  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      if (selector.current?.open && !selector.current.contains(event.target as Node)) {
        selector.current.open = false;
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);

  function close() {
    if (selector.current) selector.current.open = false;
    trigger.current?.focus();
  }

  return (
    <details
      ref={selector}
      className="selector-cv"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && selector.current?.open) {
          event.preventDefault();
          event.stopPropagation();
          close();
        }
      }}
    >
      <summary ref={trigger} className={navbar ? "accion-primaria nav-cv" : "accion-secundaria"}>
        {!navbar && <Icono nombre="descarga" size={17} />}
        Descargar CV
        <svg aria-hidden="true" viewBox="0 0 16 16" width="13" height="13" className="selector-cv-flecha">
          <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <ul className="selector-cv-opciones" aria-label="Idioma del CV">
        <li><a href={cv.es} download onClick={close} aria-label="Descargar CV en español">Español</a></li>
        <li><a href={cv.en} download onClick={close} lang="en" aria-label="Download CV in English">English</a></li>
      </ul>
    </details>
  );
}
