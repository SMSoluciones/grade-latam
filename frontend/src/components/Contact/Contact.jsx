import ContactForm from "./ContactForm";
import AnimatedBlurBackground from "../../utils/AnimatedBlurBackground";
import "./Contact.css";

const address = "contact@gradelatam.com";

function Envelope() {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 210" className="contact-art hidden w-full max-w-sm lg:block">
      <defs>
        <linearGradient id="mail-back" x2="1" y2="1">
          <stop stopColor="#82bdff" /><stop offset="1" stopColor="#174588" />
        </linearGradient>
        <linearGradient id="mail-paper" x2=".3" y2="1">
          <stop stopColor="#fff" /><stop offset="1" stopColor="#bad8ff" />
        </linearGradient>
        <linearGradient id="mail-front" x2=".2" y2="1">
          <stop stopColor="#8fc5ff" /><stop offset="1" stopColor="#3472cd" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="currentColor" strokeOpacity=".24" transform="rotate(-17 184 111)">
        <ellipse cx="184" cy="111" rx="175" ry="57" />
        <ellipse cx="184" cy="111" rx="150" ry="78" />
        <circle cx="9" cy="111" r="7" fill="#72a9ed" />
        <circle cx="334" cy="111" r="5" fill="#ff827f" />
      </g>
      <g className="contact-letter">
        <g transform="rotate(-8 180 105)" strokeLinejoin="round">
          <path d="M90 87 170 25Q180 17 190 25L270 87V177Q270 190 257 190H103Q90 190 90 177Z" fill="url(#mail-back)" />
          <rect x="107" y="35" width="146" height="132" rx="12" fill="url(#mail-paper)" stroke="white" />
          <path className="contact-pulse" d="M126 84H154l9-13 12 31 13-47 11 29h35" pathLength="1"
            fill="none" stroke="#e34a62" strokeWidth="4" strokeLinecap="round" />
          <path d="M90 87 180 145 270 87V177Q270 190 257 190H103Q90 190 90 177Z" fill="url(#mail-front)" stroke="#cee7ff" />
          <path d="M91 181 168 128Q180 120 192 128L269 181Q267 190 257 190H103Q93 190 91 181" fill="url(#mail-front)" stroke="#c5e3ff" />
        </g>
      </g>
    </svg>
  );
}

export default function Contact() {
  return (
    <section aria-labelledby="contact-title" className="contact-page relative isolate overflow-clip text-primary">
      <AnimatedBlurBackground />
      <div className="mx-auto grid min-h-svh max-w-[1240px] items-center gap-7 px-5 pt-28 pb-12 sm:px-8 md:pt-40 lg:grid-cols-[2fr_3fr] lg:gap-14 lg:pb-20">
        <header className="contact-enter">
          <p className="mb-3 flex items-center gap-3 text-sm font-semibold">
            <span className="h-0.5 w-7 rounded-full bg-secondary" /> Contacto
          </p>
          <h1 id="contact-title" className="text-5xl font-bold tracking-tight xl:text-7xl">Hablemos</h1>
          <p className="text-muted mt-4 max-w-md text-base leading-relaxed sm:text-lg">
            ¿Tenés una consulta sobre cursos, eventos o investigaciones? Escribile al equipo de GRADE LATAM.
          </p>
          <a href={`mailto:${address}`} className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold hover:underline underline-offset-4">
            <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <rect x="2" y="5" width="20" height="14" rx="3" /><path d="m3 7 9 6 9-6" />
            </svg>
            {address}
          </a>
          <Envelope />
        </header>
        <ContactForm address={address} />
      </div>
    </section>
  );
}
