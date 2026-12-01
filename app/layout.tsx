import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "../estilos.css";
import "./portafolio.css";
import { profile } from "./contenido";

export const metadata: Metadata = {
  title: { default: "Erick Vilela · Portafolio", template: "%s · Erick Vilela" },
  description: "Proyectos, tecnologías y videos técnicos de Erick Vilela.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <a className="salto" href="#contenido">Saltar al contenido</a>
        <header className="sitio-header">
          <div className="marco sitio-nav">
            <Link className="sitio-marca" href="/">Erick Vilela<span>.</span></Link>
            <nav aria-label="Navegación principal">
              <Link href="/#proyectos">Proyectos</Link>
              <Link href="/biblioteca-tecnica">Biblioteca técnica</Link>
              <Link href="/#tecnologias">Tecnologías</Link>
              {profile.contact.length > 0 && <Link href="/#contacto">Contacto</Link>}
            </nav>
          </div>
        </header>
        {children}
        <footer className="sitio-footer">
          <div className="marco">© {new Date().getFullYear()} Erick Ramiro Vilela Cevallos. Todos los derechos reservados.</div>
        </footer>
      </body>
    </html>
  );
}
