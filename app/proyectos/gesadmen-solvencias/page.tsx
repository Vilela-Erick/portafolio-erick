import type { Metadata } from "next";
import Link from "next/link";
import { siLaravel, siPhp } from "simple-icons";
import { GaleriaSolvencias } from "./galeria";

export const metadata: Metadata = {
  title: "GESADMEN · Módulo de solvencias",
  description: "Caso de proyecto sobre la emisión y consulta de certificados de solvencia en GESADMEN.",
};

export default function SolvenciasPage() {
  return (
    <main id="contenido" className="caso-proyecto">
      <div className="marco caso-navegacion">
        <Link className="regreso" href="/#proyectos">‹ Proyectos</Link>
        <nav aria-label="Secciones del caso">
          <a href="#solvencias">Historial</a>
          <a href="#emision">Emisión</a>
          <a href="#stack">Stack</a>
        </nav>
      </div>
      <section className="portada" aria-labelledby="titulo">
        <p className="sobrelinea">
          GESADMEN <span>·</span> SISTEMA DE RECAUDACIÓN - 2026
        </p>
        <h1 id="titulo">Módulo de certificados de solvencia</h1>
        <p className="introduccion">
          Desarrollé funciones para emitir certificados y consultar su historial
          para el Cuerpo de Bomberos de Montecristi.
        </p>
        <div className="resumen-tecnico">
          <span className="herramienta"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={siLaravel.path} /></svg>Laravel</span>
          <span className="herramienta">Filament</span>
          <span className="herramienta"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={siPhp.path} /></svg>PHP</span>
        </div>
      </section>

      <section
        className="experiencia"
        id="solvencias"
        aria-labelledby="titulo-solvencias"
      >
        <div className="seccion-cabecera">
          <p className="sobrelinea">MI EXPERIENCIA <span>·</span> SOLVENCIAS</p>
          <h2 id="titulo-solvencias">Consultar certificados registrados</h2>
          <p>
            Documenté cómo se organiza el historial y cómo la búsqueda conecta
            cada certificado con la persona a la que corresponde.
          </p>
        </div>
        <div className="experiencia-cuerpo">
          <div className="nota">
            <div>
              <p className="sobrelinea">QUÉ PERMITE HACER</p>
              <p>
                Buscar certificados por identificación y revisar quién los
                recibió y si siguen activos o fueron anulados.
              </p>
            </div>
          </div>
          <div className="explicacion">
            <p className="sobrelinea">CÓMO FUNCIONA</p>
            <p>
              Cuando el usuario aplica el filtro, Filament pasa el texto a la
              consulta de Laravel. Con Eloquent, la consulta parte del
              certificado, sigue la relación con el comprobante y llega a la
              identificación del contribuyente. La base de datos devuelve las
              coincidencias parciales y Filament las muestra en el historial.
            </p>
          </div>
        </div>
      </section>
      <section className="evidencias" id="emision" aria-labelledby="titulo-evidencias">
        <div className="seccion-cabecera evidencias-cabecera">
          <p className="sobrelinea">RECORRIDO DEL MÓDULO</p>
          <h2 id="titulo-evidencias">De la emisión al certificado</h2>
          <p>La emisión empieza en Filament. Laravel valida y guarda los datos. El documento se puede descargar desde el historial cuando se necesita.</p>
        </div>
        <ol className="pasos-emision">
          <li>
            <strong>Completar el formulario.</strong>
            Filament recoge el contribuyente, el tipo de trámite, los predios, el punto de emisión y los datos del pago.
          </li>
          <li>
            <strong>Registrar la emisión.</strong>
            El servicio de Laravel verifica que los predios seleccionados puedan certificarse y pertenezcan al contribuyente. Después obtiene el número del comprobante y arma la leyenda según el tipo de trámite.
          </li>
          <li>
            <strong>Descargar el certificado.</strong>
            El nuevo registro aparece en el historial. Al seleccionar «Reimprimir», Laravel recupera los datos guardados, los coloca en una plantilla Blade y usa Dompdf para generar el archivo.
          </li>
        </ol>
        <GaleriaSolvencias />
        <div className="detalle-emision">
          <h3>Guardar la emisión como una sola operación</h3>
          <p>
            Una emisión crea varios registros relacionados. El servicio guarda el
            comprobante, el certificado, los datos de los predios y las formas de
            pago dentro de una misma transacción. Si ocurre un error durante el
            guardado, Laravel revierte los cambios de esa operación. Así el
            historial muestra emisiones completas.
          </p>

          <h3>Pruebas del módulo</h3>
          <ul>
            <li>El formulario lista los predios que se pueden certificar.</li>
            <li>El servicio rechaza predios de otro contribuyente y pagos cuyo total difiere del valor del certificado.</li>
            <li>Las pruebas de permisos comprueban que el personal de recaudación puede consultar y emitir certificados. La anulación queda reservada al perfil administrador.</li>
          </ul>
        </div>
      </section>
      <section className="evidencias stack" id="stack" aria-labelledby="titulo-stack">
        <div className="seccion-cabecera evidencias-cabecera">
          <h2 id="titulo-stack">Stack y dependencias</h2>
          <p>Estas son las herramientas que usé para construir el formulario, consultar el historial y generar los certificados.</p>
        </div>
        <dl className="ficha-stack">
          <div>
            <dt>PHP 8.3+ y Laravel 13</dt>
            <dd><code>laravel/framework</code> 13.43.0. Organicé las reglas de emisión en un servicio y usé Eloquent para consultar las relaciones entre certificados, comprobantes y contribuyentes.</dd>
          </div>
          <div>
            <dt>Filament 5 y Livewire 4</dt>
            <dd><code>filament/filament</code> 5.12.0 y <code>livewire/livewire</code> 4.4.9. Filament proporciona el formulario de emisión y el historial con sus filtros. Livewire es la dependencia de Filament que comunica los cambios de la interfaz con Laravel.</dd>
          </div>
          <div>
            <dt>MySQL</dt>
            <dd>La base de datos configurada para el proyecto. Los certificados, los comprobantes y los predios asociados se guardan en tablas relacionadas.</dd>
          </div>
          <div>
            <dt>Blade y Dompdf</dt>
            <dd><code>barryvdh/laravel-dompdf</code> 3.1.2. La plantilla Blade organiza los datos del certificado y Dompdf la convierte en un PDF descargable.</dd>
          </div>
          <div>
            <dt>Tailwind CSS 4 y Vite 8</dt>
            <dd>Son parte de la base del proyecto. Tailwind CSS se usa para los estilos y Vite compila los recursos del frontend.</dd>
          </div>
          <div>
            <dt>Composer y PHPUnit 12</dt>
            <dd>Composer gestiona las dependencias de PHP. El módulo incluye pruebas con <code>phpunit/phpunit</code> 12.5.45 para el formulario, la lógica de emisión y los permisos.</dd>
          </div>
        </dl>
      </section>
    </main>
  );
}
