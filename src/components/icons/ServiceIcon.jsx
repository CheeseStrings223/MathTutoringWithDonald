import { PAPER } from "../../theme";

export default function ServiceIcon({ name, color = PAPER }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  switch (name) {
    case "bars":
      return (
        <svg {...common}>
          <path d="M4 20V10M12 20V4M20 20V13" />
        </svg>
      );
    case "book":
      return (
        <svg {...common}>
          <path d="M4 5c3-1.5 6-1.5 8 0v14c-2-1.5-5-1.5-8 0V5Z" />
          <path d="M20 5c-3-1.5-6-1.5-8 0v14c2-1.5 5-1.5 8 0V5Z" />
        </svg>
      );
    case "plus":
      return (
        <svg {...common}>
          <path d="M12 5v14M5 12h14" />
        </svg>
      );
    case "function":
      return (
        <svg {...common}>
          <path d="M9 4c-3 0-3 3-3.5 6M5.5 10H8M5.5 14C5 17 5 20 3 20" />
          <path d="M14 9l6 10M20 9l-6 10" />
        </svg>
      );
    case "triangle":
      return (
        <svg {...common}>
          <path d="M12 4 21 20H3Z" />
          <path d="M12 11v6" />
        </svg>
      );
    case "integral":
      return (
        <svg {...common}>
          <path d="M8 5c-1.5 0-2.5 1-2.5 2.5S6.5 10 8 10" />
          <path d="M16 14c1.5 0 2.5 1 2.5 2.5S17.5 19 16 19" />
          <path d="M9 6.5c1-1.2 2-1.5 3-.5l4 16" />
        </svg>
      );
    default:
      return null;
  }
}
