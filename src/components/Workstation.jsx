import TrackingEyes from './TrackingEyes';
import { useState } from 'react';
import { ArrowDownRight, ArrowLeft, ArrowRight } from 'lucide-react';
import DeskBooks from './DeskBooks';

function Keyboard() {
  return (
    <g transform="matrix(1 .1 -.72 .58 140 407)" strokeWidth="2.5">
      <rect y="15" width="338" height="139" rx="10" fill="#a09e91" />
      <rect width="338" height="139" rx="10" fill="#e7e4d8" />
      <rect x="10" y="11" width="318" height="116" rx="5" fill="#343430" />
      {[0, 1, 2, 3, 4].map(row => (
        <g key={row} transform={`translate(13 ${13 + row * 23})`}>
          {Array.from({ length: row === 4 ? 7 : 13 }, (_, col) => {
            const space = row === 4 && col === 3;
            const x = col * 24 + (row === 4 && col > 3 ? 144 : 0);
            const accent = (!row && !col) || (row === 2 && col === 12);
            return <rect key={col} x={x} width={space ? 166 : 22} height="20" rx="4"
              fill={accent ? '#ffbc26' : row === 4 && !space ? '#aaa89f' : '#faf8ed'} />;
          })}
        </g>
      ))}
    </g>
  );
}

function Desk({ project }) {
  const logoWidth = project.artwork === 'crumbs' ? 148 : 196;
  return (
    <svg viewBox="0 0 720 570" className="desk" fill="none"
      stroke="#20211f" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <pattern id="shade" width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r=".9" fill="#282721" stroke="none" />
        </pattern>
        <pattern id="scan" width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 0H4" stroke="white" strokeWidth="1" opacity=".15" />
        </pattern>
      </defs>
      <path d="M32 484 210 363 632 363 706 414 395 555Z" fill="url(#shade)" stroke="none" opacity=".36"/>
      <path d="M139 327C-27 357 165 411 47 427Q-20 454 103 464M543 353C724 366 387 420 541 469" strokeWidth="6"/>
      <DeskBooks />
      {/* CRT cabinet and recessed screen */}
      <g transform="matrix(1 .09 0 1 122 59)">
        <path d="M22 304V341L333 341 465 278V234Z" fill="#99998d"/>
        <path d="M22 304H333V341H22Z" fill="#d2cfc0"/>
        <path d="M12 0 117 -48Q122 -51 141 -51H449Q471 -51 471 -31V243Q471 258 458 264L350 315Z" fill="#b5b3a6"/>
        <path d="M12 0 117 -48Q122 -51 141 -51H449Q460 -51 465 -45L354 7Z" fill="#fffdf1"/>
        <path d="M361 15 471 -36V243Q471 258 458 264L350 315Z" fill="url(#shade)" opacity=".45" stroke="none"/>
        {Array.from({length: 12}, (_, i) => <path key={i} d={`M385 ${145 + i * 8}l64 -30`} strokeWidth="4"/>)}
        <rect width="364" height="320" rx="21" fill="#ece9db"/>
        <rect x="21" y="20" width="322" height="227" rx="24" fill="#bdbbac"/>
        <path d="M27 238 56 212H308L336 238Q334 247 315 247H49Q34 247 27 238Z" fill="#fffdf0" stroke="none"/>
        <a href={'#' + project.artwork} aria-label={`View ${project.title} project`}>
          <rect x="34" y="32" width="296" height="202" rx="27"
            fill={project.artwork === 'crumbs' ? '#fbf9f5' : '#171916'} />
          <image href={project.background} x="39" y="49" width="286" height="168" preserveAspectRatio="none" />
          <image className={project.artwork === 'kairos' ? 'screen-blend' : undefined}
            href={project.logo} x={182 - logoWidth / 2} y="102" width={logoWidth} height="61" />
          <rect x="34" y="32" width="296" height="202" rx="27" fill="url(#scan)"/>
          <path d="M48 79Q46 43 83 45" stroke="#fff" opacity=".28" strokeWidth="5"/>
        </a>
        <rect x="214" y="272" width="122" height="9" rx="4" fill="#242520"/>
        <rect x="304" y="290" width="28" height="8" rx="2" fill="#a5a49a"/>
        <circle cx="34" cy="281" r="6" fill="#ffce38"/>
        <path d="M50 281H80" strokeWidth="5"/>
        {/* A note pinned to the edge of the bezel */}
        <g transform="translate(347 206) rotate(-12)">
          <path d="M0 0H83V74L70 84H0Z" fill="#ffda59"/>
          <path d="M70 84V72H83" fill="#fff0aa"/>
          <path d="M21 -5H62V8H21Z" fill="#eee4c4" strokeWidth="1" />
          <TrackingEyes x={41} y={34} />
          <path d="M20 46Q40 75 63 45" strokeWidth="4"/>
        </g>
      </g>
      <Keyboard />
      {/* Wired mouse */}
      <g transform="translate(541 457) rotate(30)">
        <rect width="66" height="91" rx="29" fill="#a4a297"/>
        <rect x="-5" y="-4" width="64" height="84" rx="28" fill="#ebe9da"/>
        <path d="M-4 29H58M27 -4V29"/>
        <rect x="23" y="7" width="8" height="16" rx="4" fill="#ffc436"/>
      </g>
      {/* Coffee and steam */}
      <g transform="translate(567 320)">
        <path d="M77 33C137 3 126 86 79 74" strokeWidth="19"/>
        <path d="M77 33C137 3 126 86 79 74" stroke="#f3eddb" strokeWidth="12"/>
        <path d="M0 15 4 79C4 105 83 105 83 79L87 15Z" fill="#ffca3c"/>
        <ellipse cx="43.5" cy="15" rx="43.5" ry="15" fill="#fff6d7"/>
        <ellipse cx="43.5" cy="19" rx="34" ry="9" fill="#423124"/>
        <path d="M17 44 8 51 17 59M45 44 54 51 45 59M35 40 27 63"/>
        <path d="M34 -12C12 -38 57 -39 35 -66M54 -11C34 -30 78 -33 58 -51" stroke="currentColor" opacity=".6"/>
      </g>
      <path transform="translate(0 110)" d="M61 105 43 84M83 92 77 64M46 130 20 123M623 109q18 -2 19 -25 1 22 19 25 -18 4 -19 25 -1 -21 -19 -25Z" stroke="currentColor"/>
    </svg>
  );
}

export default function Workstation({ projects }) {
  const [index, setIndex] = useState(0);
  const project = projects[index];
  const change = step => setIndex(current => (current + step + projects.length) % projects.length);

  return (
    <>
      <Desk project={project} />
      <div className="switcher" role="group" aria-label="Featured projects">
        <button aria-label="Previous project" onClick={() => change(-1)}><ArrowLeft /></button>
        <a href={'#' + project.artwork} aria-live="polite">{project.title} <ArrowDownRight size={18} /></a>
        <button aria-label="Next project" onClick={() => change(1)}><ArrowRight /></button>
      </div>
    </>
  );
}
