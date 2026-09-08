import { useState } from "react";
import { BRICK, BRICK_DARK, CHALK, BODY_FONT, BTN_BASE } from "../theme";

export default function Button({ href, children, variant = "solid", size = "default", className = "" }) {
  const [hover, setHover] = useState(false);

  const styles =
    variant === "solid"
      ? { backgroundColor: hover ? BRICK_DARK : BRICK, color: CHALK }
      : { backgroundColor: hover ? "rgba(250,247,239,0.1)" : "transparent", color: CHALK, borderColor: CHALK };

  const padding = size === "compact" ? "px-4 py-2" : "px-6 py-3";

  return (
    <a
      href={href}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={`${BTN_BASE} text-sm font-semibold ${padding} rounded-sm ${variant === "outline" ? "border" : ""} ${className}`}
      style={{ ...styles, fontFamily: BODY_FONT, outlineColor: BRICK }}
    >
      {children}
    </a>
  );
}
