"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Icono } from "./icono";

export type CapturaCaso = {
  src: string;
  width: number;
  height: number;
  title: string;
  caption?: string;
  alt: string;
};

export function CarruselCaso({
  slides, label, anchorPrefix = "captura",
}: {
  slides: readonly [CapturaCaso, ...CapturaCaso[]];
  label: string;
  anchorPrefix?: string;
}) {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const expandButton = useRef<HTMLButtonElement>(null);
  const total = slides.length;
  const slide = slides[index];

  useEffect(() => {
    const leerHash = () => {
      const prefix = `#${anchorPrefix}-`;
      if (!window.location.hash.startsWith(prefix)) return;
      const value = window.location.hash.slice(prefix.length);
      if (!/^\d+$/.test(value)) return;
      const destination = Number(value) - 1;
      if (destination >= 0 && destination < total) setIndex(destination);
    };
    leerHash();
    window.addEventListener("hashchange", leerHash);
    window.addEventListener("popstate", leerHash);
    return () => {
      window.removeEventListener("hashchange", leerHash);
      window.removeEventListener("popstate", leerHash);
    };
  }, [total, anchorPrefix]);

  function mover(delta: number) {
    const next = (index + delta + total) % total;
    setIndex(next);
    window.history.replaceState(window.history.state, "", `#${anchorPrefix}-${next + 1}`);
  }

  function teclado(event: KeyboardEvent<HTMLElement>) {
    if (total < 2 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      mover(event.key === "ArrowRight" ? 1 : -1);
    }
  }

  function abrir() {
    dialog.current?.showModal();
    setExpanded(true);
  }

  function cerrar() {
    setExpanded(false);
    expandButton.current?.focus();
  }

  const captura = (enModal = false) => (
    <img
      src={slide.src}
      alt={slide.alt}
      width={slide.width}
      height={slide.height}
      loading={enModal ? "eager" : undefined}
      decoding="async"
    />
  );

  const controles = total > 1 && (
    <div className="caso-carrusel-paginacion">
      <button type="button" aria-label="Ver captura anterior" onClick={() => mover(-1)}>
        <Icono nombre="anterior" size={21} />
      </button>
      <span className="caso-carrusel-contador" aria-label={`Captura ${index + 1} de ${total}`}>
        {index + 1} de {total}
      </span>
      <button type="button" aria-label="Ver captura siguiente" onClick={() => mover(1)}>
        <Icono nombre="siguiente" size={21} />
      </button>
    </div>
  );

  return (
    <section className="caso-carrusel" aria-roledescription={total > 1 ? "carrusel" : undefined} aria-label={label} onKeyDown={teclado}>
      {slides.map((item, i) => <span className="caso-ancla-captura" id={`${anchorPrefix}-${i + 1}`} key={item.src} aria-hidden="true" />)}
      <figure>
        <div className="caso-carrusel-marco">{captura()}</div>
        <div className="caso-carrusel-barra">
          {controles}
          <button ref={expandButton} type="button" aria-label="Ver captura en pantalla completa" onClick={abrir}>
            <Icono nombre="expandir" size={23} />
          </button>
        </div>
        <figcaption aria-live="polite" aria-atomic="true">
          <strong>{slide.title}</strong>
          {slide.caption && <span>{slide.caption}</span>}
        </figcaption>
      </figure>

      <dialog ref={dialog} className="caso-modal-capturas" aria-label={`${label} en pantalla completa`} onClose={cerrar}>
        <div className="caso-modal-cabecera">
          <p>{slide.title}</p>
          <button type="button" aria-label="Cerrar pantalla completa" onClick={() => dialog.current?.close()} autoFocus>
            <Icono nombre="cerrar" size={25} />
          </button>
        </div>
        {expanded && (
          <div className="caso-modal-imagen" role="region" aria-label="Imagen ampliada" tabIndex={0}>
            {captura(true)}
          </div>
        )}
        <div className="caso-modal-pie">
          {expanded && controles}
          {slide.caption && <p aria-live="polite">{slide.caption}</p>}
        </div>
      </dialog>
    </section>
  );
}
