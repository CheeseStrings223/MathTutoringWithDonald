import { INK, PAPER, BRICK, GOLD } from "../../theme";

export default function WaterlooSeal({ size = 88 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="50" r="46" fill={PAPER} stroke={INK} strokeWidth="2" />
      <circle cx="50" cy="50" r="38" fill="none" stroke={GOLD} strokeWidth="1.5" />
      <path
        d="M50 22 L58 44 L82 44 L62 58 L70 80 L50 66 L30 80 L38 58 L18 44 L42 44 Z"
        fill={BRICK}
        stroke={INK}
        strokeWidth="1"
      />
      <text x="50" y="94" textAnchor="middle" fontSize="7" fill={INK} fontFamily="Inter, sans-serif" fontWeight="600">
        WATERLOO
      </text>
    </svg>
  );
}
