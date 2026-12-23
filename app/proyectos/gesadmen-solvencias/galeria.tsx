import { CarruselCaso, type CapturaCaso } from "../../components/carrusel-caso";

const slides: [CapturaCaso, ...CapturaCaso[]] = [
  {
    src: "/proyectos/solvencias/emision.png",
    width: 1109, height: 620,
    title: "Emisión",
    caption: "Así se registra el contribuyente, el trámite, los predios y la forma de pago.",
    alt: "Formulario de emisión de un certificado de solvencia",
  },
  {
    src: "/proyectos/solvencias/filtros.png",
    width: 1103, height: 790,
    title: "Consulta del historial",
    caption: "Filtros para localizar certificados registrados.",
    alt: "Historial de solvencias con el panel de filtros abierto",
  },
  {
    src: "/proyectos/solvencias/historial.png",
    width: 1103, height: 313,
    title: "Registro emitido",
    caption: "El certificado con su número, contribuyente y estado.",
    alt: "Certificado emitido en la tabla de historial",
  },
  {
    src: "/proyectos/solvencias/certificado-pdf.png",
    width: 690, height: 578,
    title: "Documento generado",
    caption: "El PDF con el trámite, los predios asociados y la leyenda correspondiente.",
    alt: "Vista previa de un certificado de solvencia en PDF",
  },
];

export function GaleriaSolvencias() {
  return <CarruselCaso slides={slides} label="Capturas de GESADMEN" />;
}
