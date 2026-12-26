import { useLayoutEffect, useRef, useState } from "react";
import AnimatedBlurBackground from "../../utils/AnimatedBlurBackground";
import corCovidLatamMainCover from "../../library/CorCOVID LATAM main.jpg";
import corCovidLatamMainPdf from "../../library/CorCOVID LATAM main.pdf";
import corCovidLatamPsyCover from "../../library/CorCOVID LATAM Psy.jpg";
import corCovidLatamPsyPdf from "../../library/CorCOVID LATAM Psy.pdf";
import corCovidRationaleCover from "../../library/CorCOVID rationale.jpg";
import corCovidRationalePdf from "../../library/CorCOVID rationale.pdf";
import corVaccRationaleCover from "../../library/CorVacc rationale.jpg";
import corVaccRationalePdf from "../../library/CorVacc rationale.pdf";
import corVaccResultsCover from "../../library/CorVacc results.jpg";
import corVaccResultsPdf from "../../library/CorVacc results.pdf";
import pafaModeCover from "../../library/PUBLICACION MODO PAFA PRIMERA.jpg";
import pafaModePdf from "../../library/PUBLICACION MODO PAFA PRIMERA.pdf";
import vipfarmaRationaleCover from "../../library/VIPFARMA rationale.jpg";
import vipfarmaRationalePdf from "../../library/VIPFARMA rationale.pdf";



const BookIcon = () => (
  <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M6.5 5.5A2.5 2.5 0 0 1 9 3h9v16H9a2.5 2.5 0 0 0-2.5 2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M6.5 5.5V21H5a2 2 0 0 1-2-2V7.5a2 2 0 0 1 2-2h1.5Z" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10 7h5" strokeLinecap="round" />
    <path d="M10 10h5" strokeLinecap="round" />
  </svg>
);

const HeartPulseIcon = () => (
  <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M4 12h3l2-4 3 8 2-4h6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 21s-6.5-4.35-8.5-8.24C2.2 10.2 3.3 6.9 6.6 6.1A4.8 4.8 0 0 1 12 8.1a4.8 4.8 0 0 1 5.4-2c3.3.8 4.4 4.1 3.1 6.66C18.5 16.65 12 21 12 21Z" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M12 3 5 6v5c0 5.2 3.35 8.85 7 10 3.65-1.15 7-4.8 7-10V6l-7-3Z" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9 12h6" strokeLinecap="round" />
    <path d="M12 9v6" strokeLinecap="round" />
  </svg>
);

const PulseIcon = () => (
  <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M3 12h4l2.2-4.4L12.7 17l2.1-5H21" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M6 5.5h12" strokeLinecap="round" opacity="0.35" />
    <path d="M6 18.5h12" strokeLinecap="round" opacity="0.35" />
  </svg>
);

const categories = [
  {
    title: "COVID-19 y cardiometabolismo",
    description:
      "Estudios y publicaciones vinculadas al impacto de la pandemia en pacientes cardiometabólicos ambulatorios, incluyendo diseño, resultados y dimensión psicosocial.",
    icon: <BookIcon />,
    accentClass: "bibliography-accent-blue",
    resources: [
      {
        type: "Investigación",
        title: "CorCOVID LATAM Study: Rationale and Design",
        description: "Diseño y fundamento del estudio sobre el impacto de la pandemia en pacientes cardiometabólicos no infectados en Latinoamérica.",
        file: corCovidRationalePdf,
        cover: corCovidRationaleCover,
        filename: "CorCOVID rationale.pdf",
        format: "PDF",
        pages: 7,
      },
      {
        type: "Investigación",
        title: "CorCOVID LATAM Study: Main Publication",
        description: "Publicación principal del estudio en pacientes ambulatorios con enfermedad cardiometabólica y sin evidencia de COVID-19.",
        file: corCovidLatamMainPdf,
        cover: corCovidLatamMainCover,
        filename: "CorCOVID LATAM main.pdf",
        format: "PDF",
        pages: 12,
      },
      {
        type: "Investigación",
        title: "CorCOVID LATAM Psy",
        description: "Material complementario enfocado en el impacto psicosocial y de salud mental asociado al contexto pandémico en la cohorte CorCOVID LATAM.",
        file: corCovidLatamPsyPdf,
        cover: corCovidLatamPsyCover,
        filename: "CorCOVID LATAM Psy.pdf",
        format: "PDF",
        pages: 13,
      },
    ],
  },
  {
    title: "Inmunización y prevención cardiovascular",
    description:
      "Publicaciones enfocadas en vacunación, prevención y enfermedad cardiovascular en Latinoamérica, con material de racional y resultados del estudio CorVacc.",
    icon: <HeartPulseIcon />,
    accentClass: "bibliography-accent-coral",
    resources: [
      {
        type: "Investigación",
        title: "CorVacc Study: Rationale",
        description: "Documento de base conceptual y metodológica para el estudio sobre inmunización y enfermedad cardiovascular.",
        file: corVaccRationalePdf,
        cover: corVaccRationaleCover,
        filename: "CorVacc rationale.pdf",
        format: "PDF",
        pages: 9,
      },
      {
        type: "Investigación",
        title: "Immunization and Cardiovascular Disease in Latin America: CorVacc Results",
        description: "Resultados del estudio CorVacc sobre vacunas, factores de riesgo y enfermedad cardiovascular en la región.",
        file: corVaccResultsPdf,
        cover: corVaccResultsCover,
        filename: "CorVacc results.pdf",
        format: "PDF",
        pages: 15,
      },
    ],
  },
  {
    title: "Arritmias y monitoreo",
    description:
      "Material orientado a fibrilación auricular y procedimientos de evaluación vinculados al estudio PA/AF mode.",
    icon: <ShieldIcon />,
    accentClass: "bibliography-accent-green",
    resources: [
      {
        type: "Investigación",
        title: "PA/AF Mode Study Procedures",
        description: "Publicación con procedimientos del estudio PA/AF mode, vinculada a evaluación y seguimiento en arritmias.",
        file: pafaModePdf,
        cover: pafaModeCover,
        filename: "PUBLICACION MODO PAFA PRIMERA.pdf",
        format: "PDF",
        pages: 6,
      },
    ],
  },
  {
    title: "Farmacoterapia y práctica clínica",
    description:
      "Documentos de base metodológica asociados a evaluación farmacológica y desarrollo de investigación clínica en el entorno de práctica médica.",
    icon: <PulseIcon />,
    accentClass: "bibliography-accent-gold",
    resources: [
      {
        type: "Investigación",
        title: "VIPFARMA Rationale",
        description: "Documento de racional del proyecto VIPFARMA, incorporado como material de consulta técnica dentro del área farmacoterapéutica.",
        file: vipfarmaRationalePdf,
        cover: vipfarmaRationaleCover,
        filename: "VIPFARMA rationale.pdf",
        format: "PDF",
        pages: 4,
      },
    ],
  },
];

const normalize = value => value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
const publications = categories.flatMap(({ resources, ...area }) =>
  resources.map(item => ({
    ...item,
    area,
    search: normalize([area.title, area.description, item.title, item.description, item.type, item.format].join(" ")),
  }))
);

function Icon({ path }) {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  );
}

function Publication({ item }) {
  const preview = { href: item.file, target: "_blank", rel: "noopener noreferrer" };
  return (
    <article className="theme-card-strong grid grid-cols-[68px_1fr] items-start gap-x-4 gap-y-3 rounded-3xl p-4 transition-shadow hover:shadow-lg sm:grid-cols-[126px_1fr] sm:gap-x-6 sm:p-6">
      <a {...preview} tabIndex={-1} aria-hidden="true"
        className={`group grid aspect-[3/4] place-items-center rounded-xl sm:row-span-3 ${item.area.accentClass}`}>
        <img loading="lazy" src={item.cover} alt=""
          className="w-[74%] -rotate-3 rounded-sm shadow-[0_5px_12px_#132f5533] motion-safe:transition-transform group-hover:rotate-0" />
      </a>
      <div>
        <p className="text-xs font-semibold text-primary sm:text-sm">{item.area.title}</p>
        <h2 className="mt-1 text-lg font-bold leading-tight text-[var(--color-text-main)] sm:text-xl">
          <a {...preview} className="hover:underline underline-offset-4">{item.title}</a>
        </h2>
      </div>
      <p className="text-muted col-span-full text-sm leading-relaxed sm:col-start-2 sm:text-base">{item.description}</p>
      <div className="col-span-full flex flex-wrap items-center gap-x-4 gap-y-2 sm:col-start-2">
        <span className="text-muted mr-auto w-full text-sm sm:w-auto">{item.format} · {item.pages} páginas</span>
        <a {...preview} aria-label={`Ver PDF en otra pestaña, ${item.title}`}
          className="flex min-h-11 items-center gap-1 text-sm font-semibold text-primary hover:underline">
          Ver PDF <Icon path="M6 18 18 6M7 6h11v11" />
        </a>
        <a href={item.file} download={item.filename} aria-label={`Descargar ${item.title}`}
          className="glass-action inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#20518c] px-5 text-sm font-bold text-white! transition-colors hover:bg-[#123761]">
          <Icon path="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" /> Descargar
        </a>
      </div>
    </article>
  );
}

export default function Bibliography() {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState("");
  const [outgoing, setOutgoing] = useState(null);
  const layoutRef = useRef(null);
  const previousHeight = useRef(null);
  const resultsRef = useRef(null);
  const outgoingRef = useRef(null);

  // Measure the whole grid so the sidebar also sets the footer's resting position.
  const rememberHeight = () => {
    previousHeight.current = layoutRef.current.getBoundingClientRect().height;
  };

  useLayoutEffect(() => {
    const grid = layoutRef.current;
    const from = previousHeight.current;
    previousHeight.current = null;
    if (from === null || !grid.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const to = grid.getBoundingClientRect().height;
    if (Math.abs(from - to) < 1) return;
    const resize = grid.animate([
      { height: from + "px", overflow: "clip" },
      { height: to + "px", overflow: "clip" },
    ], {
      duration: 850,
      easing: "cubic-bezier(.32, 0, .16, 1)",
    });
    return () => resize.cancel();
  }, [area, query]);

  // Keep the previous collection behind the next one during the crossfade.
  useLayoutEffect(() => {
    const list = resultsRef.current;
    const previous = outgoingRef.current;
    if (!list.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animations = [];
    if (previous) {
      const exit = previous.animate([
        { opacity: 1, transform: "translateY(0)" },
        { opacity: 0, transform: "translateY(-10px)" },
      ], { duration: 360, easing: "cubic-bezier(.4, 0, .55, 1)", fill: "forwards" });
      exit.onfinish = () => setOutgoing(null);
      animations.push(exit);
    }

    Array.from(list.children).forEach((card, index) => {
      const delay = Math.min(index, 4) * 65;
      animations.push(card.animate([
        { opacity: 0, transform: "translateY(22px)" },
        { opacity: 0.12, transform: "translateY(17px)", offset: 0.22 },
        { opacity: 1, transform: "translateY(0)" },
      ], { delay, duration: 810, easing: "cubic-bezier(.32, 0, .16, 1)", fill: "backwards" }));

      // The cover settles a little later than the text, like the offset panels in the clip.
      const cover = card.querySelector("img");
      if (cover) {
        animations.push(cover.parentElement.animate([
          { transform: "translateY(16px)" },
          { transform: "translateY(0)" },
        ], { delay, duration: 980, easing: "cubic-bezier(.22, .65, .18, 1)", fill: "backwards" }));
      }
    });

    return () => animations.forEach(animation => {
      animation.onfinish = null;
      animation.cancel();
    });
  }, [area]);

  const terms = normalize(query.trim()).split(/\s+/);
  const matches = publications.filter(item => terms.every(term => item.search.includes(term)));
  const results = matches.filter(item => !area || item.area.title === area);
  const selectArea = next => {
    if (next === area) return;
    rememberHeight();
    const animate = resultsRef.current.animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setOutgoing(animate && results.length ? results : null);
    setArea(next);
  };
  const reset = () => {
    rememberHeight();
    setQuery("");
    selectArea("");
  };

  return (
    <div className="bibliography-page relative isolate overflow-clip pt-28 pb-20 md:pt-44">
      <AnimatedBlurBackground />
      <div className="relative z-10 mx-auto max-w-[1300px] px-4 sm:px-8">
        <header className="mb-8 grid items-center gap-5 lg:grid-cols-[1fr_42%]">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl">Biblioteca científica</h1>
            <p className="text-muted mt-3 text-base sm:text-lg">Consultá y descargá los estudios de GRADE LATAM.</p>
          </div>
          <label className="theme-card-strong flex items-center gap-3 rounded-full px-5 text-primary shadow-sm focus-within:ring-2 focus-within:ring-primary">
            <Icon path="M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5" />
            <input type="search" value={query} onChange={e => { rememberHeight(); setQuery(e.target.value); }}
              aria-label="Buscar publicaciones" placeholder="Buscar por título o tema"
              className="h-14 min-w-0 flex-1 bg-transparent text-[var(--color-text-main)] outline-none" />
          </label>
        </header>
        <div ref={layoutRef} className="grid auto-rows-max content-start items-start gap-4 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-8">
          <aside className="theme-card-strong hidden rounded-3xl p-4 lg:sticky lg:top-36 lg:block">
            <h2 className="text-muted px-3 py-4 text-xs font-bold uppercase tracking-widest">Áreas de estudio</h2>
            {[{ title: "", icon: <Icon path="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" /> }, ...categories].map(({ title, icon }) => (
              <button type="button" key={title} aria-pressed={area === title} onClick={() => selectArea(title)}
                className="mb-1 grid w-full cursor-pointer grid-cols-[28px_1fr_auto] items-center gap-3 rounded-2xl px-3 py-4 text-left text-sm font-semibold text-primary transition-colors hover:bg-primary-light aria-pressed:bg-[#20518c] aria-pressed:text-white">
                <span aria-hidden="true" className="grid place-items-center">{icon}</span>
                {title || "Todas las áreas"}
                <span className="tabular-nums">{matches.filter(item => !title || item.area.title === title).length}</span>
              </button>
            ))}
          </aside>
          <select aria-label="Filtrar por área" value={area} onChange={e => selectArea(e.target.value)}
            className="theme-card-strong h-12 w-full min-w-0 rounded-xl px-3 text-primary lg:hidden">
            <option value="">Todas las áreas</option>
            {categories.map(({ title }) => <option key={title}>{title}</option>)}
          </select>
          <section aria-label="Publicaciones" className="grid min-w-0 gap-4">
            <div className="flex min-h-10 flex-wrap items-center justify-between gap-2 text-sm">
              <p role="status" className="text-muted font-semibold">
                {results.length === 1 ? "1 publicación" : `${results.length} publicaciones`}
              </p>
              {(query || area) && <button type="button" onClick={reset}
                className="cursor-pointer font-semibold text-primary underline underline-offset-4">Limpiar filtros</button>}
            </div>
            <div className="relative min-w-0">
              {outgoing && (
                <div ref={outgoingRef} inert aria-hidden="true"
                  className="pointer-events-none absolute inset-0 grid content-start gap-4 overflow-clip">
                  {outgoing.map(item => <Publication key={item.file} item={item} />)}
                </div>
              )}
              <div ref={resultsRef} className="relative grid min-w-0 gap-4">
                {results.map(item => <Publication key={item.file} item={item} />)}
                {!results.length && (
                  <div className="theme-card-strong rounded-3xl p-10 text-center">
                    <h2 className="text-xl font-bold text-primary">No encontramos publicaciones</h2>
                    <p className="text-muted mt-2">Probá con otro término o elegí otra área.</p>
                    <button type="button" className="cta-secondary mt-5" onClick={reset}>Ver todas las publicaciones</button>
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
