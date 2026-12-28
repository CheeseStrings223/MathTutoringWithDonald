import { useState } from "react";
import { BRICK, BRICK_DARK, CHALK, INK, GOLD, BODY_FONT, BTN_BASE } from "../theme";

export default function Button({
  href,
  onClick,
  children,
  variant = "solid",
  size = "default",
  className = "",
  type = "button",
  target,
  rel,
}) {
  const [hover, setHover] = useState(false);

  let styles;
  if (variant === "solid") {
    styles = {
      backgroundColor: hover ? BRICK_DARK : BRICK,
      color: CHALK,
      boxShadow: hover ? "0 8px 24px -6px rgba(193,57,43,0.55)" : "0 4px 14px -4px rgba(193,57,43,0.35)",
      transform: hover ? "translateY(-1px)" : "translateY(0)",
    };
  } else if (variant === "gold") {
    styles = {
      backgroundColor: hover ? "#D8B36C" : GOLD,
      color: INK,
      boxShadow: hover ? "0 8px 22px -6px rgba(203,163,92,0.45)" : "none",
      transform: hover ? "translateY(-1px)" : "translateY(0)",
    };
  } else if (variant === "chalk") {
    styles = {
      backgroundColor: hover ? "#FFFFFF" : CHALK,
      color: INK,
      boxShadow: hover ? "4px 4px 0px #17140F" : "2px 2px 0px #17140F",
      transform: hover ? "translate(-1px, -1px)" : "translate(0, 0)",
    };
  } else {
    styles = {
      backgroundColor: hover ? "rgba(250,247,239,0.1)" : "rgba(250,247,239,0.03)",
      color: CHALK,
      borderColor: hover ? GOLD : "rgba(250,247,239,0.45)",
      transform: hover ? "translateY(-1px)" : "translateY(0)",
    };
  }

  const padding = size === "compact" ? "px-4 py-2 text-xs sm:text-sm" : "px-6 py-3 text-sm";
  const classes = `${BTN_BASE} font-semibold ${padding} rounded-md ${
    variant === "outline" ? "border" : ""
  } ${className}`;

  const handlers = {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onClick,
  };

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        {...handlers}
        className={classes}
        style={{ ...styles, fontFamily: BODY_FONT, outlineColor: GOLD }}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      {...handlers}
      className={classes}
      style={{ ...styles, fontFamily: BODY_FONT, outlineColor: GOLD }}
    >
      {children}
    </button>
  );
}
