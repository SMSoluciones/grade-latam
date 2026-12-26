import { lazy, Suspense, useRef, useState } from "react";
import artwork from "../../assets/EventLog.png";

const Daniel = lazy(() => import("../Daniel"));

// Reuse unobstructed strips of the board behind the animated teacher.
function BoardStrip({ x, y, width, height, source }) {
  return (
    <svg x={x} y={y} width={width} height={height} viewBox={source} preserveAspectRatio="none" overflow="hidden">
      <image href={artwork} width="717" height="504" />
    </svg>
  );
}

export default function Lecture() {
  const [reduced] = useState(() => typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const hovered = useRef(false);
  const [ready, setReady] = useState(false);
  return (
    <div onMouseEnter={() => { hovered.current = true; }}
      onMouseLeave={() => { hovered.current = false; }}
      role="img" aria-label="Daniel presenta un curso cardiometabólico ante cuatro estudiantes"
      className="relative aspect-[717/504] w-full max-w-[340px] sm:max-w-[440px] md:max-w-[560px] lg:max-w-[620px] xl:max-w-[700px] drop-shadow-xl">
      {!ready ? <img src={artwork} alt="" className="absolute inset-0 w-full" /> : (
        <svg className="absolute inset-0 w-full" viewBox="0 0 717 504" aria-hidden="true">
          <BoardStrip x="0" y="0" width="717" height="120" source="0 0 717 120" />
          <BoardStrip x="0" y="119" width="400" height="218" source="0 119 400 218" />
          <BoardStrip x="399" y="119" width="131" height="162" source="399 119 131 162" />
          <BoardStrip x="399" y="280" width="133" height="45" source="399 270 133 11" />
          <BoardStrip x="529" y="119" width="25" height="206" source="504 188 25 23" />
          <BoardStrip x="553" y="119" width="13" height="207" source="553 92 13 27" />
          <BoardStrip x="399" y="324" width="166" height="13" source="235 324 166 13" />
          <path d="M694 119V449Q694 473 670 473H250" stroke="white" strokeWidth="2" fill="none" />
        </svg>
      )}
      <Suspense fallback={null}>
        {!reduced && <Daniel lecture hovered={hovered} onReady={setReady} />}
      </Suspense>
      {ready && (
        <svg className="absolute inset-0 w-full pointer-events-none" viewBox="0 0 717 504" aria-hidden="true">
          <clipPath id="lecture-audience">
            <path d="M0 337H416V398H434Q441 365 471 367Q502 366 508 398L516 465L523 475L530 504H0Z" />
          </clipPath>
          <image href={artwork} width="717" height="504" clipPath="url(#lecture-audience)" />
        </svg>
      )}
    </div>
  );
}
