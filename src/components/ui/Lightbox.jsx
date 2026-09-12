import { useCallback, useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export default function Lightbox({ images, index, onClose, onNavigate }) {
  const isOpen = index !== null && index >= 0;

  const prev = useCallback(() => {
    onNavigate((index - 1 + images.length) % images.length);
  }, [index, images.length, onNavigate]);

  const next = useCallback(() => {
    onNavigate((index + 1) % images.length);
  }, [index, images.length, onNavigate]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose, prev, next]);

  if (!isOpen) return null;

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image viewer" onClick={onClose}>
      <button className="lightbox-close" aria-label="Close viewer" onClick={onClose}>
        <X size={20} />
      </button>
      <button className="lightbox-nav lightbox-prev" aria-label="Previous image" onClick={(e) => { e.stopPropagation(); prev(); }}>
        <ChevronLeft size={22} />
      </button>
      <figure onClick={(e) => e.stopPropagation()}>
        <img src={images[index].src} alt={images[index].alt} />
        <figcaption>
          {images[index].alt} · {index + 1} / {images.length}
        </figcaption>
      </figure>
      <button className="lightbox-nav lightbox-next" aria-label="Next image" onClick={(e) => { e.stopPropagation(); next(); }}>
        <ChevronRight size={22} />
      </button>
    </div>
  );
}
