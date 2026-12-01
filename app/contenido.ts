import {
  siCss, siDocker, siGit, siHtml5, siJavascript, siMysql, siNestjs,
  siPhp, siPostgresql, siPython, siReact, siTailwindcss, siTypescript,
  type SimpleIcon,
} from "simple-icons";

export const profile: {
  photo: string | null;
  contact: { label: string; href: string }[];
} = {
  photo: null,
  contact: [],
};

export const project = {
  href: "/proyectos/gesadmen-solvencias",
  title: "GESADMEN · Módulo de solvencias",
  description: "Emisión de certificados, historial de consultas y descargas en PDF para el Cuerpo de Bomberos de Montecristi.",
  image: "/proyectos/solvencias/emision.png",
  technologies: ["Laravel", "Filament", "PHP", "MySQL"],
};

export type Video = {
  id: string;
  title: string;
  description: string;
  category: string;
  topics: string[];
  featured: boolean;
};

export const videos: Video[] = [
  {
    id: "b6TDUG_adBc",
    title: "Cómo contenerizo un servidor NestJS con Docker",
    description: "Preparo los archivos de configuración, construyo la imagen y compruebo que el servidor funciona dentro del contenedor.",
    category: "Infraestructura",
    topics: ["Docker", "NestJS", "Contenedores"],
    featured: true,
  },
  {
    id: "oCsPq8ZJHeo",
    title: "Cómo aplicaría Scrum al desarrollo de un producto",
    description: "Explico cómo organizaría el trabajo de un equipo durante el desarrollo de un producto con Scrum.",
    category: "Gestión de producto",
    topics: ["Scrum", "Agilidad"],
    featured: true,
  },
];

type Level = 1 | 2 | 3;
type Technology = { name: string; icon?: SimpleIcon; level?: Level; percentage?: number; evidence?: string };
type TechnologyGroup = { name: string; items: Technology[] };

export const levels = { 1: "En aprendizaje", 2: "Uso práctico", 3: "Uso frecuente" };

export const technologies: TechnologyGroup[] = [
  {
    name: "Frontend",
    items: [
      { name: "React", icon: siReact, percentage: 95 },
      { name: "JavaScript", icon: siJavascript, percentage: 95 },
      { name: "HTML5", icon: siHtml5, percentage: 95 },
      { name: "CSS3", icon: siCss, percentage: 95 },
      { name: "Tailwind CSS", icon: siTailwindcss, percentage: 95 },
    ],
  },
  {
    name: "Backend y lenguajes",
    items: [
      { name: "NestJS", icon: siNestjs, level: 2, evidence: "/biblioteca-tecnica#b6TDUG_adBc" },
      { name: "TypeScript", icon: siTypescript },
      { name: "Python", icon: siPython, percentage: 50 },
      { name: "PHP", icon: siPhp, level: 2, evidence: project.href },
    ],
  },
  {
    name: "Bases de datos",
    items: [
      { name: "PostgreSQL", icon: siPostgresql, percentage: 75 },
      { name: "MySQL", icon: siMysql, percentage: 30, evidence: project.href },
      { name: "SQL", percentage: 75 },
    ],
  },
  {
    name: "Herramientas",
    items: [
      { name: "Git", icon: siGit, percentage: 90 },
      { name: "Docker", icon: siDocker, level: 2, evidence: "/biblioteca-tecnica#b6TDUG_adBc" },
      { name: "IA", percentage: 50 },
    ],
  },
];
