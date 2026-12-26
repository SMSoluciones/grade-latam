import "./Events.css";
import { Link } from "react-router-dom";
import EventGrid from "./EventGrid";
import Reveal from "../Reveal";
import auditorium from "../../assets/Prof-Img/All5.jpg";

import laPlata from "../../assets/events/la-plata-cover.jpg";
import simposio from "../../assets/events/la-plata.png";
import cordoba from "../../assets/events/cordoba.jpg";
import puntaCana from "../../assets/events/punta-cana-cover.jpg";
import escuela from "../../assets/events/punta-cana.jpeg";

const schedule = [
  {
    id: "la-plata-2027",
    title: "Simposio «Los cardiólogos también hablamos de vacunas»",
    location: "La Plata, Argentina",
    date: "2027-03-19",
    image: laPlata,
    imageClass: "scale-[2.06] origin-[50%_56%]",
    poster: simposio,
  },
  {
    id: "cordoba-2027",
    title: "Congreso Nacional de Cardiología FAC",
    location: "Córdoba, Argentina",
    date: "2027-06-02",
    endDate: "2027-06-04",
    image: cordoba,
  },
  {
    id: "punta-cana-2027",
    title: "10.ª Escuela Anual y Regional de Hipertensión y Prevención Cardiovascular",
    location: "Punta Cana, República Dominicana",
    date: "2027-10-28",
    endDate: "2027-10-31",
    image: puntaCana,
    poster: escuela,
  },
];

export default function NextEvents({ hideAllEventsButton = false }) {
  const now = new Date();
  const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(n => String(n).padStart(2, "0")).join("-");
  const upcoming = schedule.filter(item => (item.endDate ?? item.date) >= today).sort((a, b) => a.date.localeCompare(b.date));
  return (
    <section id="agenda" aria-labelledby="agenda-title" className="events-wrap my-12 scroll-mt-28 md:my-20 md:scroll-mt-36">
      <Reveal className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h2 id="agenda-title" className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">Próximos eventos</h2>
        {!hideAllEventsButton && <Link to="/events" className="event-link">Eventos y cursos <span aria-hidden="true">→</span></Link>}
      </Reveal>
      {upcoming.length ? <EventGrid events={upcoming} /> : (
        <Reveal delay={85}>
          <div className="glass-panel grid overflow-hidden rounded-[28px] md:grid-cols-[.9fr_1.1fr]">
            <div className="relative min-h-48 sm:min-h-64">
              <img src={auditorium} alt="Profesionales de la salud en el auditorio" loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-center" />
            </div>
            <div className="flex flex-col items-start justify-center p-6 sm:p-9 lg:p-12">
              <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-primary">
                <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <rect x="3" y="5" width="18" height="16" rx="3" /><path d="M7 3v4m10-4v4M3 10h18M8 15h2" />
                </svg>
                Agenda de GRADE LATAM
              </div>
              <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">Aún no hay fechas publicadas</h3>
              <p className="text-muted mt-3 max-w-md leading-relaxed">¿Te interesa un curso o congreso en particular? Consultanos por la próxima edición.</p>
              <Link to="/contact" className="event-primary mt-6">Consultar fechas <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </Reveal>
      )}
    </section>
  );
}
