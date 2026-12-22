import TrackingEyes from './TrackingEyes';
import '../styles/heading-sketch.css';

function Smile({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="none">
      <TrackingEyes x={0} y={0} />
      <path d="M-3.5 3.5q3.5 5 7 0" />
    </g>
  );
}

const sketches = {
  projects: (
    <g transform="rotate(-8 40 40)">
      <path d="M10 60V20q0-4 5-4h15l7 7h26q4 0 4 5v32Z" />
      <path d="M19 47 23 12h34l8 9-4 27Z" />
      <path d="M56 13v10h8M31 22h14M30 28h20" fill="none" />
      <path d="M10 60 17 36q1-3 5-3h49q4 0 2 5l-7 22q-1 4-5 4H14q-4 0-4-4Z" />
      <Smile x={41} y={48} />
    </g>
  ),
  experience: (
    <g transform="rotate(8 40 40)">
      <path d="M26 26v-9q0-6 6-6h16q6 0 6 6v9h-6v-9H32v9Z" />
      <rect x="9" y="23" width="62" height="41" rx="7" />
      <path d="M9 34q0 6 7 6h48q7 0 7-6V29q0-6-7-6H16q-7 0-7 6Z" />
      <path d="M19 35h6v11h-6zM55 35h6v11h-6z" fill="currentColor" />
      <Smile x={40} y={51} />
    </g>
  ),
  about: (
    <>
      <path d="M39 37Q12 40 9 16q25-3 30 21ZM40 36Q41 9 68 7q5 27-28 29Z" />
      <path d="M21 23q14 7 19 17 5-14 17-22" fill="none" />
      <path d="M17 38h46l-5 27q-1 5-6 5H28q-5 0-6-5Z" />
      <rect x="13" y="34" width="54" height="9" rx="4" />
      <Smile x={40} y={55} />
    </>
  ),
  education: (
    <g transform="rotate(-6 40 40)">
      <path d="M67 41H16C1 41 1 63 16 63h51q-6-10 0-22Z" />
      <path d="M17 19h47c15 0 15 22 0 22H17q6-12 0-22Z" />
      <path d="M23 26h9M22 33h8M43 48h18M48 55h13" />
      <path d="M19 49h12v22l-6-5-6 5Z" fill="currentColor" />
      <Smile x={50} y={29} />
    </g>
  ),
  skills: (
    <g transform="rotate(8 40 40)">
      <path d="M7 52 16 20q1-5 7-5h34q6 0 7 5l9 32v8q0 5-5 5H12q-5 0-5-5Z" />
      <rect x="16" y="15" width="48" height="35" rx="7" />
      <path d="M25 26l-5 6 5 6m30-12 5 6-5 6M9 56h62" fill="none" />
      <g transform="translate(40 32) scale(.82)"><Smile x={0} y={0} /></g>
    </g>
  ),
  certifications: (
    <g transform="rotate(9 40 40)">
      <path d="M25 43 15 70l12-5 6 9 7-24 8 24 6-9 12 5-11-28Z" />
      <path d="M40 9q10-9 15 3 14-1 11 12 11 8 0 16 1 13-12 11-6 13-14 4-10 9-15-4-14 2-11-11-11-9 0-16-2-13 11-12 6-12 15-3Z" />
      <circle cx="40" cy="32" r="18" />
      <Smile x={40} y={31} />
    </g>
  ),
  contact: (
    <g transform="rotate(-12 40 40)">
      <path d="M6 31h10M2 40h10M7 49h6" />
      <rect x="19" y="22" width="55" height="39" rx="5" />
      <path d="m20 32 26 19 27-19M21 59l15-15m21 0 15 15" fill="none" />
      <path d="M46 57c-15-9-5-16 0-10 5-6 15 1 0 10Z" fill="currentColor" />
      <Smile x={46} y={32} />
    </g>
  ),
};

export default function HeadingSketch({ name }) {
  return (
    <svg className="heading-sketch" viewBox="0 0 80 80" aria-hidden="true"
      stroke="currentColor" fill="var(--paper)" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      {sketches[name]}
    </svg>
  );
}
