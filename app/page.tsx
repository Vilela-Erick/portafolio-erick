import Link from "next/link";
import { GrupoTecnologia } from "./components/grupo-tecnologia";
import { Icono, type IconName } from "./components/icono";
import { VideoCover } from "./components/video-cover";
import { profile, projects, technologies, videos } from "./contenido";

const contactIcons: Record<string, IconName> = {
  Correo: "correo",
  GitHub: "github",
  LinkedIn: "linkedin",
};
const work: {
  title: string;
  description: string;
  icon: IconName;
  link?: string;
}[] = [
  {
    title: "Arquitectura",
    description:
      "Exploro el diseño modular y la separación de las reglas de negocio para que el código sea más fácil de mantener.",
    icon: "arquitectura",
  },
  {
    title: "Desarrollo ágil",
    description:
      "Estudio Scrum, Lean y XP para planificar por iteraciones, priorizar y revisar lo que se puede mejorar.",
    icon: "iteracion",
    link: "/biblioteca-tecnica#oCsPq8ZJHeo",
  },
  {
    title: "Calidad de software",
    description:
      "Versiono el código y documento los flujos. Reviso la validación y los controles de acceso al estudiar una implementación.",
    icon: "calidad",
  },
  {
    title: "Backend y datos",
    description:
      "Desarrollo APIs y estudio cómo modelar los datos y mantener su integridad en los sistemas de negocio.",
    icon: "datos",
  },
];

export default function HomePage() {
  const featured = videos.filter((video) => video.featured).slice(0, 3);
  const contacts = ["Correo", "LinkedIn", "GitHub"].flatMap((label) =>
    profile.contact.filter((contact) => contact.label === label),
  );

  return (
    <main id="contenido" className="portafolio-inicio">
      <section className="hero" aria-labelledby="nombre">
        <div className="marco perfil">
          <div className="perfil-texto">
            <h1 id="nombre">
              Erick Vilela<span>.</span>
            </h1>
            <p className="perfil-rol" lang="en">
              Backend Developer
            </p>
            <p className="perfil-intro">
              Me gusta crear soluciones de software que sean fáciles de mantener
              y que puedan crecer con el tiempo. Me apasiona la arquitectura
              limpia, desarrollo ágil y buenas prácticas de programación. Pero,
              sobre todo, crear tecnología que haga más fácil la vida de las
              personas.
            </p>
            <div className="perfil-acciones">
              <Link href="#proyectos" className="accion-primaria">
                Ver mis proyectos <Icono nombre="flecha" size={17} />
              </Link>
              <a href={profile.cv} className="accion-secundaria" download>
                <Icono nombre="descarga" size={17} /> Descargar CV
              </a>
            </div>
            <ul className="perfil-redes" aria-label="Enlaces de contacto">
              {contacts.map(({ label, href }) => (
                <li key={href}>
                  <a href={href}>
                    <Icono nombre={contactIcons[label]} size={17} /> {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="perfil-visual">
            <div className="retrato">
              {profile.photo ? (
                <img
                  src={profile.photo}
                  alt="Retrato de Erick Vilela"
                  width={896}
                  height={1200}
                  fetchPriority="high"
                />
              ) : (
                <span aria-hidden="true">EV</span>
              )}
            </div>
          </div>
        </div>
      </section>

      <section
        id="proyectos"
        className="marco bloque-portafolio"
        aria-labelledby="proyectos-titulo"
      >
        <h2 id="proyectos-titulo">Proyectos destacados</h2>
        <div className="proyectos-destacados">
          {projects.map((project) => (
            <article className="proyecto-destacado" key={project.href}>
              <Link
                href={project.href}
                className="proyecto-vista"
                style={{ backgroundColor: project.imageBackground }}
                aria-label={`Ver el proyecto ${project.name}`}
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width={project.width}
                  height={project.height}
                  loading="lazy"
                />
              </Link>
              <div className="proyecto-texto">
                <h3>
                  <Link href={project.href}>{project.title}</Link>
                </h3>
                <p>{project.description}</p>
                <ul className="temas" aria-label="Tecnologías del proyecto">
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
                <Link href={project.href} className="enlace-texto enlace-flecha">
                  Leer el caso de estudio <Icono nombre="flecha" size={17} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="tecnologias"
        className="marco bloque-portafolio"
        aria-labelledby="tecnologias-titulo"
      >
        <h2 id="tecnologias-titulo">Tecnologías y herramientas</h2>
        <div className="grupos-tecnologia">
          {technologies.map((group) => (
            <GrupoTecnologia key={group.id} group={group} />
          ))}
        </div>
      </section>

      <section
        className="marco bloque-portafolio forma-trabajo"
        aria-labelledby="trabajo-titulo"
      >
        <h2 id="trabajo-titulo">Cómo trabajo</h2>
        <div className="forma-trabajo-lista">
          {work.map(({ title, description, icon, link }) => (
            <article key={title}>
              <Icono nombre={icon} size={25} />
              <h3>{title}</h3>
              <p>{description}</p>
              {link && (
                <Link className="enlace-texto" href={link}>
                  Ver mi propuesta con Scrum
                </Link>
              )}
            </article>
          ))}
        </div>
      </section>

      <section
        className="marco bloque-portafolio"
        aria-labelledby="videos-titulo"
      >
        <div className="bloque-cabecera">
          <h2 id="videos-titulo">Videos destacados</h2>
          <Link
            href="/biblioteca-tecnica"
            className="enlace-texto enlace-flecha"
          >
            Ver biblioteca técnica <Icono nombre="flecha" size={17} />
          </Link>
        </div>
        <div className="videos-destacados">
          {featured.map((video) => (
            <article key={video.id} className="video-destacado">
              <a
                href={`https://youtu.be/${video.id}`}
                aria-label={`Ver en YouTube: ${video.title}`}
              >
                <VideoCover id={video.id} thumbnail={video.thumbnail} />
              </a>
              <div className="video-destacado-texto">
                <p className="categoria-destacada">{video.category}</p>
                <h3>
                  <a href={`https://youtu.be/${video.id}`}>{video.title}</a>
                </h3>
                <p>{video.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {contacts.length > 0 && (
        <section
          className="contacto"
          id="contacto"
          aria-labelledby="contacto-titulo"
        >
          <div className="marco contacto-contenido">
            <div>
              <h2 id="contacto-titulo">Transformemos ideas en soluciones.</h2>
              <p>Si tienes una idea, vamos a hacerlo realidad.</p>
              <ul className="perfil-acciones">
                {contacts.map(({ label, href }) => (
                  <li key={href}>
                    <a
                      href={href}
                      className={
                        label === "Correo"
                          ? "accion-primaria"
                          : "accion-secundaria"
                      }
                    >
                      <Icono nombre={contactIcons[label]} size={18} />
                      {label === "Correo" ? "Contactarme" : label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
