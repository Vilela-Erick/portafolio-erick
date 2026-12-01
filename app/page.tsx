import Link from "next/link";
import { VideoCover } from "./components/video-cover";
import { levels, profile, project, technologies, videos } from "./contenido";

export default function HomePage() {
  const featured = videos.filter((video) => video.featured).slice(0, 3);

  return (
    <main id="contenido" className="portafolio-inicio">
      <section className="marco perfil" aria-labelledby="nombre">
        <div className="perfil-texto">
          <p className="perfil-rol">software developer</p>
          <h1 id="nombre">
            Erick Vilela<span>.</span>
          </h1>
          <p className="perfil-intro">
            Me interesa construir aplicaciones web y entender cómo funcionan,
            desde la base de datos hasta la interfaz. Aquí comparto mis
            proyectos y cómo aplico lo que aprendo.
          </p>
          <div className="perfil-acciones">
            <Link href="#proyectos" className="accion-primaria">
              Ver mis proyectos
            </Link>
            <Link href="/biblioteca-tecnica" className="accion-secundaria">
              Biblioteca técnica
            </Link>
          </div>
        </div>
        <div className="retrato">
          {profile.photo ? (
            <img
              src={profile.photo}
              alt="Retrato de Erick Vilela"
              width="360"
              height="360"
            />
          ) : (
            <span aria-hidden="true">EV</span>
          )}
        </div>
      </section>

      <section
        id="proyectos"
        className="marco bloque-portafolio"
        aria-labelledby="proyectos-titulo"
      >
        <h2 id="proyectos-titulo">Proyectos destacados</h2>
        <article className="proyecto-destacado">
          <Link
            href={project.href}
            className="proyecto-vista"
            aria-label="Ver el proyecto GESADMEN"
          >
            <img
              src={project.image}
              alt="Formulario de emisión de certificados del sistema GESADMEN"
              width="1109"
              height="620"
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
            <Link href={project.href} className="enlace-texto">
              Leer el caso de proyecto
            </Link>
          </div>
        </article>
      </section>

      <section
        className="marco bloque-portafolio"
        aria-labelledby="videos-titulo"
      >
        <div className="bloque-cabecera">
          <h2 id="videos-titulo">Videos destacados</h2>
          <Link href="/biblioteca-tecnica" className="enlace-texto">
            Ver biblioteca técnica
          </Link>
        </div>
        <div className="videos-destacados">
          {featured.map((video) => (
            <article key={video.id} className="video-destacado">
              <a
                href={`https://youtu.be/${video.id}`}
                aria-label={`Ver en YouTube: ${video.title}`}
              >
                <VideoCover id={video.id} />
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

      <section
        id="tecnologias"
        className="marco bloque-portafolio"
        aria-labelledby="tecnologias-titulo"
      >
        <h2 id="tecnologias-titulo">Tecnologías y herramientas</h2>
        <div className="grupos-tecnologia">
          {technologies.map((group) => (
            <div className="grupo-tecnologia" key={group.name}>
              <h3>{group.name}</h3>
              <ul>
                {group.items.map(({ name, icon, level, percentage, evidence }) => (
                  <li className="tecnologia" key={name}>
                    <div className="tecnologia-nombre">
                      <span className="tecnologia-icono" aria-hidden="true">
                        {icon ? (
                          <svg viewBox="0 0 24 24">
                            <path d={icon.path} />
                          </svg>
                        ) : (
                          <span>{name}</span>
                        )}
                      </span>
                      <strong>{name}</strong>
                    </div>
                    {percentage !== undefined || level !== undefined ? (
                      <>
                        <meter
                          min="0"
                          max={percentage === undefined ? 3 : 100}
                          value={percentage ?? level}
                          aria-label={name}
                          aria-valuetext={level === undefined ? undefined : levels[level]}
                        />
                        {level !== undefined && (
                          <span className="tecnologia-nivel">{levels[level]}</span>
                        )}
                      </>
                    ) : (
                      <span
                        className="medidor-vacio"
                        aria-label="Nivel por confirmar"
                      />
                    )}
                    {evidence && (
                      <Link
                        href={evidence}
                        className="enlace-evidencia"
                        aria-label={`Ver evidencia de ${name}`}
                      >
                        Ver evidencia
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section
        className="marco bloque-portafolio forma-trabajo"
        aria-labelledby="trabajo-titulo"
      >
        <h2 id="trabajo-titulo">Cómo trabajo</h2>
        <div className="forma-trabajo-lista">
          <div>
            <h3>Arquitectura</h3>
            <p>
              Me interesa Clean Architecture y la separación entre las reglas
              del negocio y la forma de acceder a los datos.
            </p>
          </div>
          <div>
            <h3>Desarrollo ágil</h3>
            <p>
              Exploro Lean, Scrum y XP para entender cómo priorizar, iterar y
              mejorar en equipo.
            </p>
            <Link
              className="enlace-texto"
              href="/biblioteca-tecnica#oCsPq8ZJHeo"
            >
              Ver mi propuesta con Scrum
            </Link>
          </div>
          <div>
            <h3>IA y aprendizaje</h3>
            <p>
              Uso la IA para explorar soluciones y recorro el código generado
              hasta poder explicar por qué funciona.
            </p>
          </div>
        </div>
      </section>

      {profile.contact.length > 0 && (
        <section
          className="marco bloque-portafolio"
          id="contacto"
          aria-labelledby="contacto-titulo"
        >
          <h2 id="contacto-titulo">Contacto</h2>
          <ul className="perfil-acciones">
            {profile.contact.map(({ label, href }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
