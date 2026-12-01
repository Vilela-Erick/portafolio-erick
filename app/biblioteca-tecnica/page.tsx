import type { Metadata } from "next";
import Link from "next/link";
import { videos } from "../contenido";
import { VideoEntry } from "../components/video";

export const metadata: Metadata = {
  title: "Biblioteca técnica",
  description: "Videos de Erick Vilela sobre desarrollo de software y gestión de producto.",
};

export default function LibraryPage() {
  return (
    <main id="contenido" className="marco biblioteca">
      <Link className="regreso" href="/">‹ Portafolio</Link>
      <header className="interior-intro">
        <h1>Biblioteca técnica</h1>
        <p>Videos donde explico cómo implemento soluciones y cómo organizo el desarrollo de un producto.</p>
      </header>
      <div className="biblioteca-lista">
        <div className="biblioteca-columnas" aria-hidden="true">
          <span>Video</span><span>Título</span><span>Categoría</span><span>Temas</span>
        </div>
        {videos.map((video) => <VideoEntry key={video.id} video={video} />)}
      </div>
    </main>
  );
}
