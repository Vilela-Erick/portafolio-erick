import { siGithub } from "simple-icons";

const trazos = {
  codigo: "m8 6-6 6 6 6m8-12 6 6-6 6m-2-14-4 16",
  correo: "M3 5h18v14H3zM3 6l9 7 9-7",
  flecha: "M4 12h15m-6-6 6 6-6 6",
  descarga: "M12 3v12m-4-4 4 4 4-4M4 16v5h16v-5",
  arquitectura: "m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5",
  iteracion: "M20 10a8 8 0 0 0-13-4L4 9m0-5v5h5M4 14a8 8 0 0 0 13 4l3-3m0 5v-5h-5",
  calidad: "M12 22s7-3 7-9V5l-7-3-7 3v8c0 6 7 9 7 9Zm-3-10 2 2 4-4",
  datos: "M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0Zm0 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0",
  anterior: "m15 5-7 7 7 7",
  siguiente: "m9 5 7 7-7 7",
  expandir: "M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5",
  cerrar: "m6 6 12 12M6 18 18 6",
};
const marcas = {
  github: siGithub.path,
  linkedin: "M4.98 3.5a2.48 2.48 0 1 0 0 4.96 2.48 2.48 0 0 0 0-4.96ZM3 10h4v11H3zm6 0h4v1.5c.6-1 1.7-1.8 3.5-1.8 3.5 0 4.5 2 4.5 5.2V21h-4v-5.4c0-1.5-.4-2.5-1.8-2.5-1.6 0-2.2 1-2.2 2.6V21H9z",
};

export type IconName = keyof typeof trazos | keyof typeof marcas;

export function Icono({ nombre, size = 20 }: { nombre: IconName; size?: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size}>
      {nombre === "github" || nombre === "linkedin" ? (
        <path fill="currentColor" d={marcas[nombre]} />
      ) : (
        <path d={trazos[nombre]} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}
