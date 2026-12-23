export type Curriculum = { es: string; en: string };

export const profile: {
  photo: string | null;
  cv: Curriculum;
  contact: { label: string; href: string }[];
} = {
  photo: "/erick-vilela.webp",
  cv: {
    es: "/cv/Erick-Vilela_CV-ES.pdf",
    en: "/cv/Erick-Vilela_CV-EN.pdf",
  },
  contact: [
    { label: "Correo", href: "mailto:erickvc813@gmail.com" },
    { label: "GitHub", href: "https://github.com/Vilela-Erick" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/erick-vilela-ba2b27303/",
    },
  ],
};

export const projects = [
  {
    href: "/proyectos/gesadmen-solvencias",
    title: "GESADMEN · Módulo de solvencias",
    name: "GESADMEN",
    description:
      "Emisión, consulta y descarga de certificados de solvencia para el Cuerpo de Bomberos de Montecristi.",
    image: "/proyectos/solvencias/portada.webp",
    imageAlt: "Certificados de solvencia: Laravel, Filament y PDF",
    width: 1280,
    height: 720,
    technologies: ["Laravel", "Filament", "PHP", "MySQL"],
  },
  {
    href: "/proyectos/inwu",
    title: "InWU · Planificación inteligente de proyectos",
    name: "InWU",
    description:
      "Aplicación Full Stack que transforma diseños de interfaz en planes de desarrollo, asignando tareas según las habilidades y disponibilidad del equipo.",
    image: "/proyectos/inwu/landing.webp",
    imageBackground: "#171c17",
    imageAlt: "Página de inicio de InWU, con un diseño de interfaz y su plan de desarrollo",
    width: 1600,
    height: 737,
    technologies: ["React", "TypeScript", "PostgreSQL", "Supabase"],
  },
];

export type Video = {
  id: string;
  thumbnail?: string;
  title: string;
  description: string;
  category: string;
  topics: string[];
  featured: boolean;
};

export const videos: Video[] = [
  {
    id: "r-9rmna4-ug",
    thumbnail: "/videos/devops.webp",
    title: "DevOps End-to-End: Docker, GitHub Actions, Supabase y despliegue continuo en Vercel",
    description:
      "Integro Docker, GitHub Actions y Supabase en un flujo de integración y despliegue continuo con Vercel.",
    category: "DevOps",
    topics: ["Docker", "GitHub Actions", "Supabase", "Vercel", "CI/CD"],
    featured: true,
  },
  {
    id: "b6TDUG_adBc",
    thumbnail: "/videos/docker.webp",
    title: "Cómo contenerizo un servidor NestJS con Docker",
    description:
      "Preparo los archivos de configuración, construyo la imagen y compruebo que el servidor funciona dentro del contenedor.",
    category: "Infraestructura",
    topics: ["Docker", "NestJS", "Contenedores"],
    featured: true,
  },
  {
    id: "oCsPq8ZJHeo",
    thumbnail: "/videos/scrum.webp",
    title: "Cómo aplicaría Scrum al desarrollo de un producto",
    description:
      "Explico cómo organizaría el trabajo de un equipo durante el desarrollo de un producto con Scrum.",
    category: "Gestión de producto",
    topics: ["Scrum", "Agilidad"],
    featured: true,
  },
];

export type Technology = { name: string; icon: string };

export type TechnologyGroup = {
  id: string;
  name: string;
  symbol: string;
  items: Technology[];
};

export const technologies: TechnologyGroup[] = [
  {
    id: "principal",
    name: "Stack principal",
    symbol: "m8 6-6 6 6 6m8-12 6 6-6 6m-2-14-4 16",
    items: [
      { name: "NestJS", icon: "nestjs" },
      { name: "Node.js", icon: "nodejs" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Python", icon: "python" },
      { name: "React", icon: "react" },
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css3" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Docker", icon: "docker" },
    ],
  },
  {
    id: "complementarias",
    name: "Tecnologías complementarias",
    symbol: "M3 8h18v12H3zM8 8V4h8v4M3 13h18m-9 0v2",
    items: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MySQL", icon: "mysql" },
      { name: "SQL", icon: "sql" },
      { name: "Supabase", icon: "supabase" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "PHP", icon: "php" },
      { name: "Laravel", icon: "laravel" },
    ],
  },
];
