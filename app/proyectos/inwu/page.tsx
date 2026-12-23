import type { Metadata } from "next";
import { siPostgresql, siReact, siSupabase, siTypescript } from "simple-icons";
import { CarruselCaso } from "../../components/carrusel-caso";
import { CasoEstudio } from "../../components/caso-estudio";
import { Icono } from "../../components/icono";
import { capturasInwu, diagramaArquitectura, diagramaDatos, evidenciasTecnicas } from "./evidencias";
import "./inwu.css";

const repositorio = "https://github.com/Vilela-Erick/SupabaseProject";
const documentos = `${repositorio}/blob/3456087cde4b8d44a875f1ea27ae08d25a044a44/docs`;

export const metadata: Metadata = {
  title: "InWU 2.0 · Planificación inteligente de proyectos",
  description: "Caso de estudio de InWU 2.0 sobre planificación asistida por IA, persistencia transaccional, concurrencia y seguridad en Supabase.",
};

function ArquitecturaInwu() {
  return (
    <section id="arquitectura" className="inwu-seccion" aria-labelledby="titulo-arquitectura">
      <h2 id="titulo-arquitectura" className="caso-titulo-seccion">Arquitectura</h2>
      <p className="inwu-introduccion">
        El frontend está hecho con React y TypeScript y lo desplegué en Vercel. En Supabase uso Auth para manejar las sesiones, PostgREST para las consultas y RPC, y Edge Functions con Deno para gestionar los archivos y la planificación. La llamada a Gemini se hace desde el servidor.
      </p>
      <p className="inwu-introduccion">
        Durante el desarrollo seguí los principios SOLID para organizar el código y separar las responsabilidades de la interfaz, los servicios y la lógica del backend.
      </p>
      <div className="inwu-diagrama">
        <CarruselCaso slides={diagramaArquitectura} label="Diagrama de arquitectura" anchorPrefix="arquitectura-captura" />
      </div>
    </section>
  );
}

function ModeloInwu() {
  return (
    <section id="modelo" className="inwu-seccion" aria-labelledby="titulo-modelo">
      <h2 id="titulo-modelo" className="caso-titulo-seccion">Modelo de datos</h2>
      <p className="inwu-introduccion">
        Quería que cada proyecto tuviera el mismo UUID desde el primer borrador hasta el tablero. Organicé los datos en siete tablas que relacionan el proyecto con sus tecnologías, diseños, equipo, trabajadores, tareas y dependencias. Las claves foráneas compuestas ayudan a mantener esas relaciones dentro del propietario o proyecto correspondiente.
      </p>
      <div className="inwu-diagrama">
        <CarruselCaso slides={diagramaDatos} label="Diagrama entidad-relación" anchorPrefix="modelo-captura" />
      </div>
    </section>
  );
}

function PruebasInwu() {
  return (
    <section id="pruebas" className="inwu-seccion" aria-labelledby="titulo-pruebas">
      <h2 id="titulo-pruebas" className="caso-titulo-seccion">Pruebas e infraestructura</h2>
      <p className="inwu-introduccion">
        Estos son los resultados que registré para la versión 2.0 el 23 de diciembre de 2026. Ejecuté las pruebas en local y las cifras de migraciones y funciones corresponden a la versión desplegada.
      </p>
      <div className="inwu-validaciones">
        <div>
          <h3>Validación local</h3>
          <dl className="inwu-metricas">
            <div><dt>Pruebas frontend aprobadas</dt><dd>63/63</dd></div>
            <div><dt>Pruebas de análisis y planificación aprobadas</dt><dd>21/21</dd></div>
          </dl>
          <p>También probé las consultas SQL, las operaciones concurrentes y las peticiones HTTP con Auth, PostgreSQL y Storage en local. Para probar la planificación utilicé respuestas controladas de Gemini.</p>
        </div>
        <div>
          <h3>Despliegue en producción</h3>
          <dl className="inwu-metricas">
            <div><dt>Migraciones aplicadas</dt><dd>11</dd></div>
            <div><dt>Edge Functions desplegadas</dt><dd>3</dd></div>
          </dl>
          <p>Comprobé que la web publicada respondía con HTTP 200. Las pruebas de generación con Gemini real y de confirmación de correo en producción todavía están pendientes de documentar por separado.</p>
        </div>
      </div>
      <p className="inwu-nota">
        Dejé los resultados y las instrucciones de prueba en el{" "}
        <a href={`${documentos}/DEVELOPMENT_STATUS.md`} className="enlace-texto">registro de desarrollo</a>.
      </p>
      <div className="inwu-evidencias">
        <div>
          <h3>Evidencias del desarrollo</h3>
          <p>Estas son algunas capturas que fui guardando mientras trabajaba en el proyecto. Muestran las pruebas de las primeras versiones, las migraciones y los servicios que levanté con Docker.</p>
        </div>
        <CarruselCaso slides={evidenciasTecnicas} label="Evidencias técnicas históricas" anchorPrefix="evidencia" />
      </div>
    </section>
  );
}

export default function InwuPage() {
  return (
    <CasoEstudio
      className="inwu-caso"
      identificador="Caso de estudio"
      categoria="Proyecto independiente · 2026"
      titulo="InWU — Planificación inteligente de proyectos"
      descripcion="InWU convierte diseños de interfaz en un plan de desarrollo y distribuye las tareas según las habilidades y la disponibilidad del equipo."
      contexto="InWU nació durante la hackatón Supabase Builder Day. Después seguí trabajando en el proyecto para que fuera posible retomar un borrador, guardar los diseños de forma privada y recuperar operaciones si algo fallaba. También mejoré el flujo de planificación asistida por IA. La versión 2.0 ya está publicada como MVP. Durante el desarrollo me apoyé en herramientas de IA para explorar soluciones y avanzar en la implementación del proyecto."
      tecnologias={[siReact, siTypescript, siPostgresql, siSupabase]}
      acciones={
        <>
          <a href="https://inwu.vercel.app" className="enlace-texto enlace-flecha">
            Demo pública <Icono nombre="flecha" size={17} />
          </a>
          <a href={repositorio} className="enlace-texto enlace-flecha">
            <Icono nombre="github" size={17} /> Repositorio
          </a>
        </>
      }
      galeria={
        <div className="inwu-capturas">
          <CarruselCaso slides={capturasInwu} label="Recorrido funcional de InWU" />
        </div>
      }
      enlaces={[
        { href: "#planificacion", label: "Flujo" },
        { href: "#arquitectura", label: "Arquitectura" },
        { href: "#decisiones", label: "Decisiones" },
        { href: "#modelo", label: "Datos" },
        { href: "#pruebas", label: "Pruebas" },
      ]}
      flujoId="planificacion"
      flujoTitulo="Del diseño a la planificación"
      pasos={[
        { titulo: "Información del proyecto", descripcion: "Definir qué se quiere desarrollar, con qué tecnologías y guardar el avance." },
        { titulo: "Diseños de interfaz", descripcion: "Subir hasta cinco capturas que se guardan en Storage privado." },
        { titulo: "Equipo y habilidades", descripcion: "Indicar qué sabe hacer cada integrante y cuántas horas tiene disponibles." },
        { titulo: "Revisión y planificación", descripcion: "Revisar el borrador y generar las tareas con sus responsables y dependencias." },
      ]}
      despuesDelFlujo={<ArquitecturaInwu />}
      notasId="decisiones"
      notasTitulo="Decisiones de ingeniería"
      notas={[
        {
          titulo: "Persistencia mediante RPC y ACID",
          descripcion: "Al guardar un borrador tengo que actualizar varias tablas. Uso las propiedades ACID de PostgreSQL para guardar el proyecto y sus relaciones de forma consistente, aislada y duradera dentro de una sola transacción. Si falla una parte, se revierte todo el guardado.",
        },
        {
          titulo: "Concurrencia optimista",
          descripcion: "Si el mismo borrador está abierto en dos sesiones, una puede sobrescribir los cambios de la otra. Por eso compruebo la revisión antes de guardar. Cuando hay un conflicto, el asistente conserva los cambios locales para que el usuario pueda elegir cómo continuar.",
        },
        {
          titulo: "Idempotencia",
          descripcion: "Una petición puede completarse aunque el cliente pierda la respuesta. Uso UUID de solicitud e índices únicos para evitar creaciones y reservas duplicadas. Si el plan ya se generó y se repite la solicitud, devuelvo el tablero guardado.",
        },
        {
          titulo: "Autorización y aislamiento",
          descripcion: "Quería que cada usuario pudiera acceder solo a sus propios proyectos. Uso RLS para las lecturas, claves foráneas compuestas para proteger las relaciones y RPC con permisos específicos para hacer cambios en la base de datos.",
        },
        {
          titulo: "Archivos privados y recuperación",
          descripcion: "PostgreSQL y Storage manejan sus escrituras por separado. Uso estados, reservas y leases para retomar operaciones de carga o eliminación interrumpidas, y conservo marcas de eliminación para comprobar después la limpieza. Solo se pueden descargar diseños confirmados.",
        },
        {
          titulo: "Gemini y asignación determinista",
          descripcion: "Gemini propone las tareas y sus dependencias. Valido su respuesta en el servidor y PostgreSQL se encarga de asignar cada tarea según las habilidades, la carga activa y las horas disponibles del equipo. Si hay un empate, uso el UUID para resolverlo. El plan se guarda en una transacción.",
        },
      ]}
      despuesDeLasNotas={
        <>
          <ModeloInwu />
          <PruebasInwu />
        </>
      }
    />
  );
}
