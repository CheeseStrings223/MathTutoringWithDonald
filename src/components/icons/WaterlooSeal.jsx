import { INK, PAPER, BRICK, GOLD } from "../../theme";

export default function WaterlooSeal({ size = 88, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 110 110" fill="none" className={className} aria-hidden="true">
      <defs>
        <path
          id="uw-seal-top"
          d="M 18,55 A 37,37 0 1,1 92,55"
        />
        <path
          id="uw-seal-bottom"
          d="M 92,55 A 37,37 0 1,1 18,55"
        />
      </defs>
      <circle cx="55" cy="55" r="52" fill={PAPER} stroke={INK} strokeWidth="2.2" />
      <circle cx="55" cy="55" r="46" fill="none" stroke={GOLD} strokeWidth="1.4" strokeDasharray="3 3" />
      <circle cx="55" cy="55" r="28" fill={INK} />
      <path
        d="M55 34 L60.5 48 L75 48 L63 57 L67.5 71 L55 62.5 L42.5 71 L47 57 L35 48 L49.5 48 Z"
        fill={BRICK}
        stroke={GOLD}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <text
        fill={INK}
        fontSize="7.4"
        fontWeight="700"
        letterSpacing="2.2"
        fontFamily="Space Grotesk, Inter, sans-serif"
      >
        <textPath href="#uw-seal-top" startOffset="50%" textAnchor="middle">
          WATERLOO
        </textPath>
      </text>
      <text
        fill={INK}
        fontSize="6.6"
        fontWeight="700"
        letterSpacing="2"
        fontFamily="JetBrains Mono, monospace"
      >
        <textPath href="#uw-seal-bottom" startOffset="50%" textAnchor="middle">
          MATH · K–12
        </textPath>
      </text>
    </svg>
  );
}
