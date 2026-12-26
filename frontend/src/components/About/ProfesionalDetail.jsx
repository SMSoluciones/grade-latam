import { portraits } from "./portraits";

const networks = { instagram: "Instagram", linkedin: "LinkedIn", youtube: "YouTube" };

export default function ProfesionalDetail({ professional }) {
  const { id, name, country, specialty, description } = professional;
  const sentences = description.es.split(/(?<=\.) (?=[A-ZÁÉÍÓÚ])/);
  const split = Math.ceil(sentences.length / 2);
  return (
    <article className="expert-profile grid sm:grid-cols-[32%_1fr]" aria-label={name}>
      <div className="expert-portrait expert-photo">
        <img src={portraits[id]} alt={`Dr. ${name}`} />
      </div>
      <div className="expert-bio flex min-w-0 flex-col justify-center gap-5 p-5 sm:p-7 xl:p-9">
        <div>
          <p className="mb-2 text-sm font-semibold text-primary">{specialty.es} · {country.es}</p>
          <h2 className="text-2xl font-bold tracking-tight xl:text-3xl">Dr. {name}</h2>
        </div>
        <div className="text-muted space-y-3 leading-relaxed">
          <p>{sentences.slice(0, split).join(" ")}</p>
          <p>{sentences.slice(split).join(" ")}</p>
        </div>
        <div className="flex flex-wrap gap-x-5 border-t border-[var(--panel-border)] pt-2">
          {Object.entries(networks).map(([key, label]) => professional[key] && (
            <a key={key} className="expert-link" href={professional[key]} target="_blank" rel="noopener noreferrer">
              {label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
