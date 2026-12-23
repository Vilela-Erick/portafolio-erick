"use client";

import { useState } from "react";

export function VideoCover({ id, thumbnail }: { id: string; thumbnail?: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <span className="video-portada" aria-hidden="true">
      {!failed && (
        // A remote thumbnail can be unavailable for individual videos.
        // The link remains available independently of the image.
        <img
          src={thumbnail ?? `https://i.ytimg.com/vi/${id}/mqdefault.jpg`}
          alt=""
          width="1280"
          height="720"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
      <span className="video-play" />
    </span>
  );
}
