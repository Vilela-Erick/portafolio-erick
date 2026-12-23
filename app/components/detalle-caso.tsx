"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function DetalleCaso({ id, titulo, children }: { id: string; titulo: string; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const abrirDestino = () => {
      if (window.location.hash === `#${id}` && ref.current) ref.current.open = true;
    };
    abrirDestino();
    window.addEventListener("hashchange", abrirDestino);
    const enlaces = document.querySelectorAll(`a[href="#${CSS.escape(id)}"]`);
    const abrirDetalle = () => {
      if (ref.current) ref.current.open = true;
    };
    enlaces.forEach((enlace) => enlace.addEventListener("click", abrirDetalle));
    return () => {
      window.removeEventListener("hashchange", abrirDestino);
      enlaces.forEach((enlace) => enlace.removeEventListener("click", abrirDetalle));
    };
  }, [id]);

  return (
    <details id={id} ref={ref} className="caso-desplegable">
      <summary>{titulo}</summary>
      <div className="caso-detalle-contenido">{children}</div>
    </details>
  );
}
