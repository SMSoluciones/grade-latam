import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import AreaMark from "./AreaMark";
import Reveal from "../Reveal";

const areas = [
  {
    title: "Consultoría", action: "Contactar al equipo", to: "/contact",
    text: "Asesoramos a equipos de salud para incorporar innovaciones y aplicar las guías clínicas en la atención cotidiana.",
    kind: "consultation",
  },
  {
    title: "Educación", action: "Ver eventos y cursos", to: "/events",
    text: "Organizamos cursos y encuentros para discutir avances en diagnóstico y tratamiento con profesionales de la región.",
    kind: "learning",
  },
  {
    title: "Difusión científica", action: "Explorar la biblioteca", to: "/bibliografia",
    text: "Compartimos investigaciones y publicaciones de cardiología y cardiometabolismo para su consulta y descarga.",
    kind: "outreach",
  },
];

export function IntroVideo() {
  const dialog = useRef(null);
  const [playing, setPlaying] = useState(false);
  return (
    <>
      <button type="button" aria-haspopup="dialog" className="expert-video" onClick={() => {
        dialog.current.showModal();
        setPlaying(true);
      }}>
        <svg width="17" height="17" aria-hidden="true" viewBox="0 0 20 20" fill="currentColor"><path d="M4 2v16l13-8Z" /></svg>
        Ver presentación
      </button>
      <dialog ref={dialog} aria-label="Presentación de GRADE LATAM" onClose={() => setPlaying(false)}
        className="expert-dialog fixed inset-0 m-auto bg-transparent text-white backdrop:bg-[#061329]/90 backdrop:backdrop-blur-lg"
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <button type="button" aria-label="Cerrar video" className="mb-2 ml-auto block size-11 cursor-pointer rounded-full bg-white/15 text-2xl hover:bg-white/25" onClick={() => dialog.current.close()}>×</button>
        {playing && <iframe className="aspect-video w-full rounded-2xl bg-black" title="Presentación de GRADE LATAM"
          src="https://www.youtube.com/embed/gw5FzfCkZDs?autoplay=1&playsinline=1&rel=0"
          allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />}
      </dialog>
    </>
  );
}

export default function AboutUs() {
  return (
    <section className="my-12 md:my-16" aria-labelledby="areas-title">
      <Reveal>
        <h2 id="areas-title" className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">Qué hacemos</h2>
        <p className="text-muted mt-3 max-w-3xl leading-relaxed">En GRADE LATAM reunimos a profesionales de instituciones científicas de América Latina para acercar la evidencia médica a la práctica clínica.</p>
      </Reveal>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {areas.map(({ title, action, to, text, kind }, i) => (
          <Reveal key={to} delay={i * 65}>
            <article className="area-card glass-panel flex h-full flex-col items-start rounded-3xl p-6">
              <AreaMark kind={kind} />
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="text-muted mt-2 mb-4 leading-relaxed">{text}</p>
              <Link to={to} className="expert-link mt-auto">{action} <span aria-hidden="true">→</span></Link>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
