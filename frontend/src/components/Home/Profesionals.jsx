import { portraits } from "../About/portraits";
import { Link } from "react-router-dom";
import { professionals } from "../About/professionals";
import Reveal from "../Reveal";
import "../About/Experts.css";

export default function Profesionals() {
  return (
    <section className="experts-wrap my-16" aria-labelledby="experts-heading">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h2 id="experts-heading" className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">Equipo de expertos</h2>
        <Link to="/about" className="expert-link">Conocer al equipo <span aria-hidden="true">→</span></Link>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
        {professionals.map((person, index) => (
          <Reveal key={person.id} delay={index * 65}>
            <Link to={`/about?experto=${person.slug}`} className="expert-card glass-panel">
              <div className="expert-portrait expert-medallion">
                <img data-expert={person.slug} src={person.slug === "ricardo-lopez-santi" ? person.image : portraits[person.id]} alt="" loading="lazy" />
              </div>
              <div className="expert-caption">
                <p className="mb-1 text-sm font-semibold text-primary">{person.specialty.es}</p>
                <h3 className="text-lg font-bold leading-tight tracking-tight">Dr. {person.name}</h3>
                <p className="text-muted mt-1 text-sm">{person.country.es}</p>
                <span className="expert-open">Ver perfil <span aria-hidden="true">↗</span></span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
