import type { ReactNode } from "react";
import Link from "next/link";
import type { SimpleIcon } from "simple-icons";
import "./caso-estudio.css";

type NotaCaso = {
  titulo: string;
  descripcion: string;
};

type CasoEstudioProps = {
  className?: string;
  identificador: string;
  categoria: string;
  titulo: ReactNode;
  descripcion: string;
  contexto: ReactNode;
  tecnologias: SimpleIcon[];
  notas: NotaCaso[];
  galeria: ReactNode;
  enlaces: { href: string; label: string }[];
  pasos: NotaCaso[];
  acciones?: ReactNode;
  flujoId?: string;
  flujoTitulo?: string;
  notasId?: string;
  notasTitulo?: string;
  despuesDelFlujo?: ReactNode;
  despuesDeLasNotas?: ReactNode;
  children?: ReactNode;
};

export function CasoEstudio({
  className, identificador, categoria, titulo, descripcion, contexto, tecnologias, notas,
  galeria, enlaces, pasos, acciones, flujoId = "emision",
  flujoTitulo = "De la solicitud al certificado", notasId,
  notasTitulo = "Decisiones clave", despuesDelFlujo, despuesDeLasNotas, children,
}: CasoEstudioProps) {
  return (
    <main id="contenido" className={["caso-estudio", className].filter(Boolean).join(" ")}>
      <div className="caso-cabecera">
        <div className="marco">
          <div className="caso-barra">
            <Link className="caso-regreso" href="/#proyectos">
              <span aria-hidden="true">←</span> Proyectos
            </Link>
            <nav aria-label="Secciones del caso">
              {enlaces.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
            </nav>
            <span className="caso-identificador">{identificador}</span>
          </div>
          <section className="caso-resumen" aria-labelledby="titulo">
            <div className="caso-intro">
              <p className="caso-categoria">{categoria}</p>
              <h1 id="titulo">{titulo}</h1>
              <p className="caso-descripcion">{descripcion}</p>
              <ul className="caso-tecnologias" aria-label="Tecnologías del proyecto">
                {tecnologias.map((icon) => (
                  <li key={icon.slug}>
                    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18">
                      <path fill={`#${icon.hex}`} d={icon.path} />
                    </svg>
                    {icon.title}
                  </li>
                ))}
              </ul>
              {acciones && <div className="caso-acciones">{acciones}</div>}
            </div>
            <div className="caso-galeria">{galeria}</div>
          </section>
        </div>
      </div>
      <div className="marco caso-contenido">
        <section className="caso-contexto-seccion" aria-labelledby="titulo-contexto">
          <h2 id="titulo-contexto" className="caso-titulo-seccion">Contexto</h2>
          <p className="caso-contexto">{contexto}</p>
        </section>
        <section id={flujoId} className="caso-flujo" aria-labelledby="titulo-flujo">
          <h2 id="titulo-flujo" className="caso-titulo-seccion">{flujoTitulo}</h2>
          <ol className="caso-pasos">
            {pasos.map(({ titulo, descripcion }) => (
              <li key={titulo}>
                <h3>{titulo}</h3>
                <p>{descripcion}</p>
              </li>
            ))}
          </ol>
        </section>
        {despuesDelFlujo}
        <section id={notasId} className="caso-notas-seccion" aria-labelledby="titulo-decisiones">
          <h2 id="titulo-decisiones" className="caso-titulo-seccion">{notasTitulo}</h2>
          <div className="caso-notas">
            {notas.map(({ titulo, descripcion }) => (
              <section className="caso-nota" key={titulo}>
                <h3>{titulo}</h3>
                <p>{descripcion}</p>
              </section>
            ))}
          </div>
        </section>
        {despuesDeLasNotas}
        {children && (
          <section className="caso-detalles" aria-labelledby="titulo-detalles">
            <h2 id="titulo-detalles" className="caso-titulo-seccion">Detalles técnicos</h2>
            <div className="caso-acordeones">{children}</div>
          </section>
        )}
      </div>
    </main>
  );
}
