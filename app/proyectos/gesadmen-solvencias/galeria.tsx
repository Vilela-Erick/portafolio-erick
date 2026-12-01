"use client";

import { useState } from "react";

const slides = [
  { file: "emision.png", width: 1109, height: 620, title: "Emisión", caption: "Formulario para registrar el contribuyente, el trámite, los predios y la forma de pago.", alt: "Formulario de emisión de un certificado de solvencia" },
  { file: "filtros.png", width: 1103, height: 790, title: "Consulta del historial", caption: "Filtros disponibles para localizar certificados registrados.", alt: "Historial de solvencias con el panel de filtros abierto" },
  { file: "historial.png", width: 1103, height: 313, title: "Registro emitido", caption: "El certificado aparece en la tabla con su número, contribuyente y estado.", alt: "Certificado emitido en la tabla de historial" },
  { file: "certificado-pdf.png", width: 690, height: 578, title: "Documento generado", caption: "El PDF presenta el trámite, los predios asociados y la leyenda correspondiente.", alt: "Vista previa de un certificado de solvencia en PDF" },
];

export function GaleriaSolvencias() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  function changeSlide(direction: number) {
    setIndex((current) => (current + direction + slides.length) % slides.length);
  }

  return (
    <div>
      <div className="visor-capturas">
        <div className="galeria">
          <figure className="activa">
            <div className="captura">
              <img src={`/proyectos/solvencias/${slide.file}`} width={slide.width} height={slide.height} alt={slide.alt} />
            </div>
            <figcaption><strong>{slide.title}</strong><span>{slide.caption}</span></figcaption>
          </figure>
        </div>
        <button className="flecha-captura flecha-anterior" type="button" aria-label="Ver captura anterior" onClick={() => changeSlide(-1)} />
        <button className="flecha-captura flecha-siguiente" type="button" aria-label="Ver captura siguiente" onClick={() => changeSlide(1)} />
      </div>
      <div className="estado-recorrido">
        <span id="captura-posicion" role="status">{index + 1} / {slides.length}<span className="solo-lectores"> {slide.title}</span></span>
      </div>
    </div>
  );
}
