import type { CapturaCaso } from "../../components/carrusel-caso";

const ruta = "/proyectos/inwu/";

export const capturasInwu: [CapturaCaso, ...CapturaCaso[]] = [
  {
    src: ruta + "01-informacion.webp",
    width: 945,
    height: 813,
    title: "Información del proyecto",
    caption: "Aquí defino el proyecto y sus tecnologías. También puedo ver la revisión de los cambios guardados.",
    alt: "Primer paso del asistente InWU, con los datos de un proyecto de trazabilidad.",
  },
  {
    src: ruta + "02-disenos.webp",
    width: 932,
    height: 867,
    title: "Diseños de interfaz",
    caption: "En este paso subí dos diseños. El asistente indica cuando ya están guardados.",
    alt: "Segundo paso del asistente, con dos diseños cargados y guardados.",
  },
  {
    src: ruta + "03-equipo.webp",
    width: 932,
    height: 765,
    title: "Equipo y habilidades",
    caption: "Cada integrante tiene sus habilidades y las horas que puede dedicar al proyecto.",
    alt: "Formulario para configurar habilidades y disponibilidad del equipo, con nombres protegidos.",
  },
  {
    src: ruta + "04-revision.webp",
    width: 932,
    height: 793,
    title: "Revisión del borrador",
    caption: "Antes de generar el plan, puedo revisar los datos y volver a editar cada paso.",
    alt: "Cuarto paso del asistente con la información y los diseños confirmados.",
  },
  {
    src: ruta + "05-planificacion.webp",
    width: 925,
    height: 868,
    title: "Generación de la planificación",
    caption: "Una vez listo el equipo y los diseños, ya puedo generar la planificación.",
    alt: "Pantalla de revisión del equipo y acción Generar planificación.",
  },
  {
    src: ruta + "06-resumen-plan.webp",
    width: 1340,
    height: 600,
    title: "Resumen del plan",
    caption: "Este es el resumen que aparece al generar el plan, con el equipo y el avance de las tareas.",
    alt: "Resumen del proyecto con responsables anonimizados y métricas del tablero.",
  },
  {
    src: ruta + "07-tablero.webp",
    width: 1310,
    height: 822,
    title: "Tablero de tareas",
    caption: "En el tablero se puede ver quién tiene cada tarea y cuáles están bloqueadas por una dependencia.",
    alt: "Tablero Kanban de InWU con tareas asignadas y dependencias.",
  },
];

export const diagramaArquitectura: [CapturaCaso] = [
  {
    src: ruta + "arquitectura.svg",
    width: 1260,
    height: 725,
    title: "Arquitectura de InWU 2.0",
    caption: "Así se conectan los servicios en producción y en mi entorno local de desarrollo.",
    alt: "React y TypeScript en Vercel se comunican con Supabase Auth, API, PostgreSQL RPC, Storage privado y Edge Functions Deno, que llaman a Gemini. El entorno local usa Vite y Supabase CLI sobre Docker.",
  },
];

export const diagramaDatos: [CapturaCaso] = [
  {
    src: ruta + "modelo-entidad-relacion.svg",
    width: 1600,
    height: 1190,
    title: "Modelo entidad-relación vigente",
    alt: "Modelo relacional de proyectos, tecnologías, diseños, miembros, trabajadores, tareas y dependencias. Incluye auth.users y la asociación lógica con Storage privado, sin clave externa física.",
  },
];

export const evidenciasTecnicas: [CapturaCaso, ...CapturaCaso[]] = [
  {
    src: ruta + "pruebas-frontend-historicas.webp",
    width: 977,
    height: 570,
    title: "Pruebas frontend",
    caption: "En esta etapa tenía 24 pruebas de frontend aprobadas, enfocadas en el borrador y la persistencia.",
    alt: "Salida histórica del test runner con 24 pruebas frontend aprobadas.",
  },
  {
    src: ruta + "pruebas-analisis-historicas.webp",
    width: 1207,
    height: 585,
    title: "Motor de análisis",
    caption: "Una de las primeras ejecuciones de 19 pruebas del análisis, las dependencias y los errores de Gemini.",
    alt: "Salida histórica de 19 pruebas del motor de análisis aprobadas.",
  },
  {
    src: ruta + "migraciones-historicas.webp",
    width: 650,
    height: 225,
    title: "Migraciones",
    caption: "Aquí todavía tenía nueve migraciones locales, antes de agregar las dos de planificación.",
    alt: "Tabla histórica de nueve migraciones aplicadas a PostgreSQL local.",
  },
  {
    src: ruta + "docker-local.webp",
    width: 1356,
    height: 171,
    title: "Servicios de Supabase en Docker",
    caption: "Los servicios de Supabase que levanté en mi equipo con Docker.",
    alt: "Listado de los contenedores locales de Supabase, con sus servicios y estado.",
  },
];
