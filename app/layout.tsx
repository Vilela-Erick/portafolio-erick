import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Navegacion } from "./components/navegacion";
import "../estilos.css";
import "./portafolio.css";
import { profile } from "./contenido";

export const metadata: Metadata = {
  title: {
    default: "Erick Vilela · Portafolio",
    template: "%s · Erick Vilela",
  },
  description:
    "Portafolio de Erick Vilela, desarrollador backend. Proyectos de software, APIs, bases de datos y videos técnicos.",
  openGraph: {
    title: "Erick Vilela · Backend Developer",
    description:
      "Proyectos de software, APIs, bases de datos y videos técnicos.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <a className="salto" href="#contenido">
          Saltar al contenido
        </a>
        <header className="sitio-header">
          <div className="marco sitio-nav">
            <Link className="sitio-marca" href="/">
              Erick Vilela<span>.</span>
            </Link>
            <Navegacion
              cv={profile.cv}
              hasContact={profile.contact.length > 0}
            />
          </div>
        </header>
        {children}
        <footer className="sitio-footer">
          <div className="marco pie-contenido">
            <div>
              <Link className="sitio-marca" href="/">
                Erick Vilela<span>.</span>
              </Link>
              <p>Desarrollador backend</p>
            </div>
            <small>
              © {new Date().getFullYear()} Erick Ramiro Vilela Cevallos. Todos
              los derechos reservados.
            </small>
          </div>
        </footer>
      </body>
    </html>
  );
}
