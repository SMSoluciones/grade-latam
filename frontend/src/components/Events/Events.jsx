import { useState } from "react";
import { Link } from "react-router-dom";
import StatsBar from "../Home/StatsBar";
import AnimatedBlurBackground from "../../utils/AnimatedBlurBackground";
import NextEvents from "./NextEvents";
import Lecture from "./Lecture";
import Reveal from "../Reveal";

const campus = "https://www.gradelatam.com.ar/login";
const questions = [
  ["¿Cómo ingreso a un curso en el que ya me inscribí?",
    <>Abrí la <a href={campus} target="_blank" rel="noopener noreferrer">plataforma de cursos</a> e iniciá sesión con tu cuenta. Si tenés problemas para acceder, escribinos desde <Link to="/contact">Contacto</Link>.</>],
  ["¿Dónde consulto las próximas fechas?",
    <>Revisá la <a href="#agenda">agenda</a> para conocer las actividades publicadas. Si te interesa un tema en particular, podés <Link to="/contact">consultar al equipo</Link> por las próximas ediciones.</>],
  ["¿Puedo consultar material de estudio sin iniciar sesión?",
    <>Sí. En la <Link to="/bibliografia">Biblioteca científica</Link> podés buscar publicaciones por tema, leerlas en línea y descargar los PDF.</>],
];

function Questions() {
  const [open, setOpen] = useState(null);
  return (
    <section aria-labelledby="questions-title" className="events-wrap grid gap-6 pb-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
      <div>
        <h2 id="questions-title" className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">Preguntas frecuentes</h2>
        <Link className="event-link mt-4" to="/contact">Hacer otra consulta <span aria-hidden="true">→</span></Link>
      </div>
      <div className="glass-panel min-w-0 rounded-3xl px-5 sm:px-7">
        {questions.map(([question, answer], index) => (
          <div key={question} className="event-question">
            <h3>
              <button type="button" aria-expanded={open === index} aria-controls={`answer-${index}`}
                className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left font-semibold"
                onClick={() => setOpen(open === index ? null : index)}>
                {question}
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" className="shrink-0 text-primary" stroke="currentColor" strokeWidth="2">
                  <path d="M3 10h14" /><path d="M10 3v14" />
                </svg>
              </button>
            </h3>
            <div id={`answer-${index}`} inert={open !== index} className="event-answer">
              <div className="overflow-hidden"><p className="text-muted pb-5 leading-relaxed">{answer}</p></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Events() {
  return (
    <div className="events-page relative isolate overflow-clip">
      <AnimatedBlurBackground />
      <header className="events-wrap grid items-center gap-8 pt-28 pb-10 md:pt-40 lg:grid-cols-[.94fr_1.06fr] lg:gap-12 lg:pb-14">
        <Reveal>
          <p className="mb-4 flex items-center gap-3 text-sm font-semibold text-primary">
            <span className="h-0.5 w-7 rounded-full bg-secondary" /> Formación continua
          </p>
          <h1 className="text-5xl font-bold tracking-tight text-primary sm:text-6xl xl:text-7xl">Eventos y cursos</h1>
          <p className="text-muted mt-5 max-w-lg text-lg leading-relaxed sm:text-xl">
            Actualización en cardiometabolismo para profesionales de la salud de América Latina.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-6">
            <a href={campus} target="_blank" rel="noopener noreferrer" className="event-primary">
              Ingresar a mi curso <span aria-hidden="true">↗</span>
            </a>
            <a className="event-link" href="#agenda">Ver agenda <span aria-hidden="true">↓</span></a>
          </div>
        </Reveal>
        <Reveal delay={120} className="flex min-w-0 justify-center"><Lecture /></Reveal>
      </header>
      <StatsBar />
      <NextEvents hideAllEventsButton />
      <Reveal><Questions /></Reveal>
    </div>
  );
}
