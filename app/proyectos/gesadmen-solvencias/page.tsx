import type { Metadata } from "next";
import { siFilament, siLaravel, siMysql, siPhp } from "simple-icons";
import { CasoEstudio } from "../../components/caso-estudio";
import { DetalleCaso } from "../../components/detalle-caso";
import { GaleriaSolvencias } from "./galeria";

export const metadata: Metadata = {
  title: "GESADMEN · Módulo de solvencias",
  description:
    "Módulo de solvencias de GESADMEN: emisión, consulta y descarga de certificados de solvencia para el Cuerpo de Bomberos de Montecristi.",
};

export default function SolvenciasPage() {
  return (
    <CasoEstudio
      identificador="Caso de estudio"
      categoria="Recaudación del Cuerpo de Bomberos de Montecristi · 2026"
      titulo="Módulo de solvencias de GESADMEN"
      descripcion="Emisión, consulta y descarga de certificados de solvencia."
      contexto="GESADMEN es la aplicación de recaudación del Cuerpo de Bomberos de Montecristi. Me encargué del desarrollo de su módulo de solvencias, desde el formulario de emisión hasta la generación del PDF. GESADMEN está migrando de sus computadoras locales a la web; el módulo forma parte de ese proceso y todavía no está desplegado."
      tecnologias={[siLaravel, siFilament, siPhp, siMysql]}
      galeria={<GaleriaSolvencias />}
      enlaces={[
        { href: "#emision", label: "Cómo funciona" },
        { href: "#solvencias", label: "Historial" },
        { href: "#detalle-emision", label: "Emisión" },
        { href: "#stack", label: "Stack" },
      ]}
      notas={[
        {
          titulo: "Validación en el servidor",
          descripcion:
            "El formulario no basta: aunque la petición llegue manipulada, el servicio rechaza predios que no son del contribuyente o que no se pueden certificar, y pagos cuyo total no coincide con el valor del certificado.",
        },
        {
          titulo: "Emisión en una sola transacción",
          descripcion:
            "Emitir un certificado crea el comprobante, el certificado, los predios y las formas de pago. Todo se guarda en una transacción: si algo falla, no queda nada. El historial solo muestra emisiones completas.",
        },
      ]}
      pasos={[
        {
          titulo: "Formulario",
          descripcion:
            "Recaudación registra al contribuyente, el tipo de trámite, los predios, el punto de emisión y la forma de pago.",
        },
        {
          titulo: "Validación",
          descripcion:
            "El servidor valida los predios y el pago, obtiene el número del comprobante y arma la leyenda según el tipo de trámite.",
        },
        {
          titulo: "Registro",
          descripcion:
            "Comprobante, certificado, predios y pagos se guardan juntos.",
        },
        {
          titulo: "PDF",
          descripcion:
            "Desde el historial, Reimprimir recupera los datos guardados y genera el certificado en PDF con Blade y Dompdf.",
        },
      ]}
    >
      <DetalleCaso
        id="solvencias"
        titulo="Consulta por identificación"
      >
        <p>
          El historial permite filtrar por identificación del contribuyente. El
          filtro no busca un certificado suelto: parte del certificado, sigue la
          relación con su comprobante y llega a la identificación. Así se ve de
          una vez quién recibió el certificado y si sigue activo o fue anulado.
        </p>
        <p>
          Filament convierte el texto del filtro en una consulta de Eloquent que
          hace ese recorrido entre tablas. La base de datos devuelve las
          coincidencias parciales y Filament las muestra en el historial.
        </p>
      </DetalleCaso>

      <DetalleCaso
        id="detalle-emision"
        titulo="Emisión: permisos y pruebas"
      >
        <h3>Permisos por perfil</h3>
        <p>
          Recaudación puede consultar y emitir certificados. La anulación queda
          reservada al perfil administrador.
        </p>
        <h3>Pruebas del módulo</h3>
        <ul>
          <li>
            El formulario lista únicamente los predios que se pueden
            certificar.
          </li>
          <li>
            El servicio rechaza predios de otro contribuyente y pagos cuyo
            total no coincide con el valor del certificado.
          </li>
          <li>
            Las pruebas de permisos comprueban que Recaudación puede consultar
            y emitir, y que anular queda solo para administrador.
          </li>
        </ul>
      </DetalleCaso>

      <DetalleCaso id="stack" titulo="Stack y qué hace cada pieza">
        <dl className="caso-stack">
          <div>
            <dt>PHP 8.3 y Laravel 13</dt>
            <dd>
              <code>laravel/framework</code> 13.43.0. Laravel contiene el
              servicio de emisión; Eloquent hace las consultas y relaciones
              entre certificados, comprobantes y contribuyentes.
            </dd>
          </div>
          <div>
            <dt>Filament 5 y Livewire 4</dt>
            <dd>
              <code>filament/filament</code> 5.12.0 y{" "}
              <code>livewire/livewire</code> 4.4.9. Filament provee el
              formulario de emisión y el historial con filtros; Livewire
              comunica la interfaz con Laravel.
            </dd>
          </div>
          <div>
            <dt>MySQL</dt>
            <dd>
              Certificados, comprobantes, predios y pagos se guardan en tablas
              relacionadas.
            </dd>
          </div>
          <div>
            <dt>Blade y Dompdf</dt>
            <dd>
              <code>barryvdh/laravel-dompdf</code> 3.1.2. La plantilla Blade
              organiza los datos del certificado y Dompdf la convierte en un
              PDF descargable.
            </dd>
          </div>
          <div>
            <dt>Tailwind CSS 4, Vite 8, Composer y PHPUnit 12</dt>
            <dd>
              Estilos, compilación, dependencias de PHP y las pruebas del
              módulo.
            </dd>
          </div>
        </dl>
      </DetalleCaso>
    </CasoEstudio>
  );
}
