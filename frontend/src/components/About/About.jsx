import { useLayoutEffect, useRef } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import AnimatedBlurBackground from "../../utils/AnimatedBlurBackground";
import Reveal from "../Reveal";
import { professionals } from "./professionals";
import ProfesionalDetail from "./ProfesionalDetail";
import ProfesionalSlider from "./ProfesionalSlider";
import AboutUs, { IntroVideo } from "./AboutUs";
import "./Experts.css";

export default function About() {
  const [params, setParams] = useSearchParams();
  const { state } = useLocation();
  const slug = params.get("experto");
  const selected = professionals.find(p => slug ? p.slug === slug : p.id === state?.professional?.id) ?? professionals[0];
  const index = professionals.indexOf(selected);
  const panel = useRef(null);
  const previousHeight = useRef(null);

  const choose = value => {
    if (value === selected.slug) return;
    // Capture the visible height even if the previous transition is still running.
    previousHeight.current = panel.current.getBoundingClientRect().height;
    setParams({ experto: value }, { replace: true, preventScrollReset: true });
  };

  useLayoutEffect(() => {
    const element = panel.current;
    const from = previousHeight.current;
    previousHeight.current = null;
    if (from == null || !element.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const to = element.getBoundingClientRect().height;
    if (Math.abs(to - from) < 1) return;

    const animation = element.animate(
      [{ height: `${from}px` }, { height: `${to}px` }],
      { duration: 810, easing: "cubic-bezier(.32, 0, .16, 1)" }
    );
    return () => animation.cancel();
  }, [selected.id]);

  const step = direction => choose(professionals[(index + direction + professionals.length) % professionals.length].slug);

  return (
    <div className="relative isolate overflow-clip">
      <AnimatedBlurBackground />
      <div className="experts-wrap pt-28 pb-10 md:pt-40">
        <Reveal className="mb-7 flex flex-wrap items-end justify-between gap-5">
          <header>
            <p className="mb-3 flex items-center gap-3 text-sm font-semibold text-primary">
              <span className="h-0.5 w-7 rounded-full bg-secondary" /> GRADE LATAM
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl xl:text-6xl">Equipo de expertos</h1>
            <p className="text-muted mt-3 text-lg">Conocé a los profesionales que impulsan la formación y la investigación en cardiología.</p>
          </header>
          <IntroVideo />
        </Reveal>
        <div className="grid items-start gap-5 lg:grid-cols-[270px_minmax(0,1fr)] xl:grid-cols-[300px_minmax(0,1fr)]">
          <Reveal delay={65} className="hidden lg:block">
            <div role="group" aria-label="Elegir experto" className="expert-glass expert-list"
              style={{ "--selected": index }}>
              {professionals.map(person => (
                <button key={person.id} type="button" aria-pressed={person === selected}
                  onClick={() => choose(person.slug)} className="expert-choice">
                  <span className="expert-portrait size-14 shrink-0 rounded-full">
                    <img src={person.image} className="h-full w-full object-cover object-top" alt="" />
                  </span>
                  <span className="min-w-0 text-left">
                    <span className="block font-semibold leading-snug">{person.name}</span>
                    <span className="text-muted text-sm">{person.country.es}</span>
                  </span>
                </button>
              ))}
            </div>
          </Reveal>
          <div className="expert-glass flex min-w-0 items-center gap-2 p-2 lg:hidden">
            <button className="expert-arrow" aria-label="Experto anterior" onClick={() => step(-1)}>←</button>
            <select aria-label="Elegir experto" value={selected.slug} onChange={e => choose(e.target.value)}
              className="theme-input h-12 min-w-0 flex-1 rounded-2xl px-3 font-semibold">
              {professionals.map(p => <option value={p.slug} key={p.id}>{p.name}</option>)}
            </select>
            <button className="expert-arrow" aria-label="Experto siguiente" onClick={() => step(1)}>→</button>
          </div>
          <div ref={panel} className="expert-glass min-w-0 overflow-hidden">
            <span className="sr-only" role="status">Perfil de {selected.name}</span>
            <ProfesionalDetail key={selected.id} professional={selected} />
          </div>
        </div>
        <AboutUs />
        <Reveal><ProfesionalSlider /></Reveal>
      </div>
    </div>
  );
}
