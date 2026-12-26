import { useRef } from "react";
import { Link } from "react-router-dom";

const formatDate = new Intl.DateTimeFormat("es-AR", { dateStyle: "long", timeZone: "UTC" });

function Poster({ poster, title }) {
  const dialog = useRef(null);
  return (
    <>
      <button type="button" className="event-link cursor-pointer" aria-haspopup="dialog"
        onClick={() => dialog.current.showModal()}>
        Ver afiche
        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 4H4v5M15 4h5v5M4 15v5h5M20 15v5h-5" />
        </svg>
      </button>
      <dialog ref={dialog} aria-label={title}
        className="fixed inset-0 m-auto max-h-none max-w-none bg-transparent text-white backdrop:bg-[#061329]/90 backdrop:backdrop-blur-lg"
        onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}>
        <div className="mb-2 flex items-center justify-between gap-4">
          <a className="text-sm font-semibold underline underline-offset-4" href={poster} download>Descargar afiche</a>
          <button type="button" aria-label="Cerrar afiche" onClick={() => dialog.current.close()}
            className="size-11 cursor-pointer rounded-full bg-white/15 text-2xl hover:bg-white/25">×</button>
        </div>
        <img src={poster} alt={title} loading="lazy" className="max-h-[calc(100dvh-90px)] max-w-[94vw] rounded-xl object-contain" />
      </dialog>
    </>
  );
}

export default function EventCard({ image, imageClass, title, date, endDate, location, poster, link }) {
  const start = new Date(date);
  const label = endDate ? formatDate.formatRange(start, new Date(endDate)) : formatDate.format(start);
  return (
    <article className="glass-panel group flex h-full flex-col overflow-hidden rounded-3xl">
      <div className="aspect-video overflow-hidden">
        <div className="h-full motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105">
          <img src={image} alt="" loading="lazy" className={`h-full w-full object-cover ${imageClass ?? ""}`} />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5 xl:p-6">
        <p className="flex items-center gap-2 text-sm font-semibold text-primary">
          <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <rect x="3" y="5" width="18" height="16" rx="3" /><path d="M7 3v4m10-4v4M3 10h18M8 15h2" />
          </svg>
          {label}
        </p>
        <h3 className="text-xl font-bold leading-snug tracking-tight">{title}</h3>
        <p className="text-muted mb-3 flex items-center gap-2 text-sm">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" />
          </svg>
          {location}
        </p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[var(--panel-border)] pt-4">
          {link ? <a href={link} target="_blank" rel="noopener noreferrer" className="event-primary">Ver actividad ↗</a>
            : <Link className="event-primary" to="/contact" state={{ eventTitle: title }}>Consultar <span aria-hidden="true">→</span></Link>}
          {poster && <Poster poster={poster} title={title} />}
        </div>
      </div>
    </article>
  );
}
