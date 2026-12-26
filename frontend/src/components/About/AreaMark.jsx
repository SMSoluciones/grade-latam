import symbols from "./GradeSymbols.svg";

function Consultation() {
  return (
    <>
      <use href={symbols + "#globe"} transform="translate(6 -11) scale(1.64)" />
      <g className="mark-line">
        <path d="M55 39A26 26 0 1 0 13 48L10 60 25 55Q27 55 29 55" />
        <circle cx="55" cy="42" r="3.6" />
        <path className="mark-trace" pathLength="1" d="M29 55C44 54 49 65 60 65S71 51 62 51C55 51 50 58 45 58" />
      </g>
    </>
  );
}

function Learning() {
  return (
    <>
      <use href={symbols + "#cap"} transform="translate(4 2) scale(2.05)" />
      <path d="M35 42Q25 34 9 34V51Q24 51 35 59ZM39 42Q49 34 65 34V51Q50 51 39 59Z" />
      <g className="mark-line">
        <path className="mark-trace" pathLength="1" d="M4 39V56Q23 55 37 65 51 55 70 56V45" />
        <circle cx="70" cy="41" r="3.3" />
      </g>
    </>
  );
}

function Outreach() {
  return (
    <>
      <use href={symbols + "#globe"} transform="translate(6 -3.5) scale(1.55)" />
      <g className="mark-line">
        <path className="mark-trace" pathLength="1" d="M50 50A24.5 24.5 0 1 1 51 24" />
        <circle cx="51" cy="48" r="3.4" />
        <path d="M56 29Q60 35 57 41M61 21Q71 34 62 50M66 13Q81 33 68 58" />
      </g>
    </>
  );
}

const marks = { consultation: Consultation, learning: Learning, outreach: Outreach };

export default function AreaMark({ kind }) {
  const Mark = marks[kind];
  return (
    <svg className="area-mark" width="76" height="72" viewBox="0 0 76 72"
      fill="currentColor" aria-hidden="true" focusable="false">
      <Mark />
    </svg>
  );
}
