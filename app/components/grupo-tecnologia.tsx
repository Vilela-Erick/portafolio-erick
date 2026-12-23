import type { TechnologyGroup } from "../contenido";
import { Tecnologia } from "./tecnologia";

export function GrupoTecnologia({ group }: { group: TechnologyGroup }) {
  const headingId = `tecnologias-${group.id}`;

  return (
    <section className="grupo-tecnologia" aria-labelledby={headingId}>
      <h3 id={headingId}>
        <svg
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={group.symbol} />
        </svg>
        {group.name}
      </h3>
      <ul role="list">
        {group.items.map((technology) => (
          <Tecnologia key={technology.icon} technology={technology} />
        ))}
      </ul>
    </section>
  );
}
