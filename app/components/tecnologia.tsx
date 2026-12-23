import type { Technology } from "../contenido";

export function Tecnologia({ technology }: { technology: Technology }) {
  return (
    <li className="tecnologia">
      <img
        src={`/tecnologias/${technology.icon}.svg`}
        alt=""
        width={48}
        height={48}
        loading="lazy"
        decoding="async"
      />
      <span>{technology.name}</span>
    </li>
  );
}
