import type { Video } from "../contenido";
import { VideoCover } from "./video-cover";

export function VideoEntry({ video }: { video: Video }) {
  const href = `https://youtu.be/${video.id}`;

  return (
    <article className="video-fila" id={video.id}>
      <a className="video-imagen-enlace" href={href} aria-label={`Ver en YouTube: ${video.title}`}>
        <VideoCover id={video.id} thumbnail={video.thumbnail} />
      </a>
      <div className="video-texto">
        <h3><a href={href}>{video.title}</a></h3>
        <p>{video.description}</p>
      </div>
      <p className="video-categoria">{video.category}</p>
      <ul className="temas" aria-label="Temas">
        {video.topics.map((topic) => <li key={topic}>{topic}</li>)}
      </ul>
    </article>
  );
}
