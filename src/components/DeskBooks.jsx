import TrackingEyes from './TrackingEyes';
export default function DeskBooks() {
  return (
    <svg x="-308" y="189" width="346" height="366" viewBox="0 0 360 380" fill="none" stroke="#20211f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <pattern id="dots" width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r=".9" fill="#282721" stroke="none"/>
        </pattern>
        <g id="book">
          <path d="M12 0 90 -34 264 -22V21L184 57 12 44Q-8 43 1 10Q3 1 12 0Z" fill="currentColor"/>
          <path d="M184 19 260 -16V15L184 50Z" fill="#fffdf1"/>
          <path d="M185 25 245 -3M197 37 258 9" strokeWidth="1.5" opacity=".5"/>
          <path d="M12 0 184 13 264 -22M184 13Q173 34 184 57M20 6Q12 21 18 39M159 17Q154 31 159 49"/>
        </g>
      </defs>
      <path d="M8 266 123 217 346 248 232 324Z" fill="url(#dots)" stroke="none" opacity=".45"/>
      {/* Programming books */}
      <g fontFamily="monospace" fontSize="17" fontWeight="bold" textAnchor="middle">
        <g transform="translate(14 219) rotate(3)">
          <use href="#book" color="#9bb6d2"/>
          <text transform="translate(89 34) rotate(4)" fill="#20211f" stroke="none">JavaScript</text>
        </g>
        <g transform="translate(25 196) rotate(-4)">
          <use href="#book" color="#a9c9a0"/>
          <text transform="translate(89 34) rotate(4)" fill="#20211f" stroke="none">Python</text>
        </g>
      </g>
      {/* Plant */}
      <g transform="translate(155 98)">
        <path d="M0 7Q-85 24 -93 -44Q-30 -60 0 7Z" fill="#87ae7a"/>
        <path d="M0 7Q-21 -15 -71 -34"/>
        <path d="M-3 6Q1 -63 77 -72Q91 7 -3 6Z" fill="#b8d98e"/>
        <path d="M-6 19Q4 -16 57 -52M25 -24 28 -42M38 -35 56 -37"/>
        <path d="M-5 2Q-45 -17 -27 -94Q29 -62 -5 2Z" fill="#9cc789"/>
        <path d="M-5 11Q-4 -19 -20 -66"/>
        <path d="M-65 7 -53 84C-46 110 43 110 52 84L65 7Z" fill="#ee916c"/>
        <path d="M-63 19Q-53 49 61 29L65 7Z" fill="#c26d50" stroke="none"/>
        <path d="M-69 3V17C-69 43 69 43 69 17V3Z" fill="#ffa680"/>
        <ellipse cy="3" rx="69" ry="17" fill="#ffc39e"/>
        <ellipse cy="6" rx="56" ry="12" fill="#534332"/>
        <path d="M-5 9V-3M-6 7 -19 -6M-5 7 9 -6" stroke="#709b58" strokeWidth="6"/>
        <TrackingEyes x={-8} y={56} scale={2.1} />
        <path d="M-17 65Q-9 78 1 66" strokeWidth="4"/>
        <path d="M-42 63h8M20 65h8" stroke="#ffceb2" strokeWidth="5"/>
      </g>
      {/* Floppy disk */}
      <g transform="matrix(1 .12 -.76 .57 229 290)">
        <path d="M0 6H116V117H0Z" fill="#575d6b"/>
        <path d="M0 0H103L116 13V110H0Z" fill="#a8bcd9"/>
        <path d="M20 0H94V42H20Z" fill="#e4e1d6"/>
        <path d="M67 5H81V35H67Z" fill="#20211f"/>
        <path d="M17 111V55H99V111Z" fill="#fffdf1"/>
        <path d="M19 62H97" stroke="#ef936e" strokeWidth="9"/>
        <path d="M30 79H85M30 91H85" strokeWidth="2"/>
      </g>
    </svg>
  );
}
