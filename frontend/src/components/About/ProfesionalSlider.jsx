import { useEffect, useRef, useState } from "react";
import All1 from "../../assets/Prof-Img/All1.jpg";
import All2 from "../../assets/Prof-Img/All2.jpg";
import All3 from "../../assets/Prof-Img/All3.jpg";
import All5 from "../../assets/Prof-Img/All5.jpg";

const photos = [
  { src: All1, caption: "Encuentro FAC y GRADE LATAM", layout: "col-span-2 md:col-span-1 md:row-span-2" },
  { src: All2, caption: "Reunión del equipo al aire libre", layout: "row-span-2" },
  { src: All3, caption: "Entrega de reconocimiento", layout: "" },
  { src: All5, caption: "Asistentes en el auditorio", layout: "" },
];

const control = "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-white/25 bg-white/10 hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2";

function Icon({ path }) {
  return (
    <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  );
}

function Viewer({ initial, onClose }) {
  const dialog = useRef(null);
  const touch = useRef(null);
  const [index, setIndex] = useState(initial);
  const move = (step) => setIndex(i => (i + step + photos.length) % photos.length);
  const photo = photos[index];

  useEffect(() => {
    const element = dialog.current;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    element.showModal();
    return () => {
      element.close();
      root.style.overflow = previous;
    };
  }, []);

  return (
    <dialog ref={dialog} aria-label="Galería de GRADE LATAM"
      className="fixed inset-0 m-auto h-dvh max-h-none w-full max-w-none bg-transparent p-0 text-white backdrop:bg-[#061329]/95 backdrop:backdrop-blur-lg"
      onCancel={onClose}
      onKeyDown={event => {
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}>
      <div className="mx-auto grid h-full max-w-[1520px] grid-rows-[auto_minmax(0,1fr)_auto] gap-3 p-3 sm:gap-5 sm:p-6"
        onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
        <header className="flex items-center gap-4">
          <div className="flex-1" aria-live="polite" aria-atomic="true">
            <p className="text-xs font-semibold tracking-widest text-blue-200">
              GRADE LATAM · {index + 1} / {photos.length}
            </p>
            <p className="text-sm font-semibold sm:text-xl">{photo.caption}</p>
          </div>
          <button type="button" className={control} aria-label="Cerrar galería" onClick={onClose}>
            <Icon path="M6 6l12 12M18 6L6 18" />
          </button>
        </header>
        <div className="flex min-h-0 items-center justify-center" onClick={onClose}
          onTouchStart={e => { touch.current = e.touches.length === 1 ? e.touches[0] : null; }}
          onTouchEnd={e => {
            if (!touch.current) return;
            const dx = e.changedTouches[0].clientX - touch.current.clientX;
            const dy = e.changedTouches[0].clientY - touch.current.clientY;
            touch.current = null;
            if (Math.abs(dx) > Math.max(48, Math.abs(dy))) move(dx < 0 ? 1 : -1);
          }}>
          <img src={photo.src} alt={photo.caption} onClick={e => e.stopPropagation()}
            className="max-h-full max-w-full rounded-xl object-contain shadow-2xl" />
        </div>
        <div className="flex items-center justify-center gap-3 sm:gap-8">
          <button type="button" className={control} aria-label="Foto anterior" onClick={() => move(-1)}>
            <Icon path="M15 5l-7 7 7 7" />
          </button>
          <div className="grid min-w-0 grid-cols-4 gap-2 sm:gap-3">
            {photos.map(({ src, caption }, i) => (
              <button key={src} type="button" aria-label={caption} aria-current={i === index}
                onClick={() => setIndex(i)}
                className="h-11 w-full max-w-14 cursor-pointer overflow-hidden rounded-lg opacity-55 transition-opacity hover:opacity-100 aria-current:opacity-100 aria-current:ring-2 aria-current:ring-blue-200 aria-current:ring-offset-2 aria-current:ring-offset-slate-900 sm:h-14 sm:max-w-20">
                <img src={src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
          <button type="button" className={control} aria-label="Foto siguiente" onClick={() => move(1)}>
            <Icon path="M9 5l7 7-7 7" />
          </button>
        </div>
      </div>
    </dialog>
  );
}

export default function ProfesionalSlider() {
  const [selected, setSelected] = useState(null);
  return (
    <section aria-label="Galería de fotos" className="mx-auto w-full max-w-[1300px] py-5">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-4xl">Encuentros del equipo</h2>
        <button type="button" onClick={() => setSelected(0)}
          className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-primary/30 px-5 text-sm font-semibold text-primary transition-colors hover:bg-primary-light">
          <Icon path="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" />
          Ver galería ({photos.length})
        </button>
      </div>
      <div className="grid aspect-[3/4] grid-cols-2 grid-rows-[2fr_1fr_1fr] gap-2 md:aspect-[2.75] md:grid-cols-[4fr_2.25fr_2fr] md:grid-rows-2 md:gap-4">
        {photos.map(({ src, caption, layout }, i) => (
          <button type="button" key={src} onClick={() => setSelected(i)} aria-label={`Ampliar foto de ${caption}`}
            className={`group relative min-h-0 min-w-0 cursor-zoom-in overflow-hidden rounded-xl bg-primary-light focus-visible:outline-offset-4 md:rounded-2xl ${layout}`}>
            <img src={src} alt="" loading="lazy" className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105" />
            {i === 0 && (
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-linear-to-t from-[#04152e]/90 to-transparent p-4 pt-14 text-left font-semibold text-white lg:p-6 lg:pt-20 lg:text-xl">
                {caption}
                <span className={control}><Icon path="M9 4H4v5M15 4h5v5M4 15v5h5M20 15v5h-5" /></span>
              </span>
            )}
          </button>
        ))}
      </div>
      {selected !== null && <Viewer initial={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
