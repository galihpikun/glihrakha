"use client";

const svgProps = (className = "w-4 h-4") => ({
  viewBox: "0 0 16 16",
  fill: "currentColor",
  shapeRendering: "crispEdges",
  className: `${className} shrink-0`,
  "aria-hidden": true,
});

export function PixelComputer({ className }) {
  return (
    <svg {...svgProps(className)}>
      <rect x="1" y="2" width="14" height="9" />
      <rect x="3" y="4" width="10" height="5" fill="var(--card)" />
      <rect x="5" y="11" width="6" height="2" />
      <rect x="3" y="13" width="10" height="1" />
    </svg>
  );
}

export function PixelFolder({ className }) {
  return (
    <svg {...svgProps(className)}>
      <rect x="1" y="3" width="5" height="2" />
      <rect x="1" y="5" width="14" height="9" />
      <rect x="2" y="6" width="12" height="7" fill="var(--card)" />
      <rect x="2" y="6" width="12" height="1" />
    </svg>
  );
}

export function PixelBrowser({ className }) {
  return (
    <svg {...svgProps(className)}>
      <rect x="1" y="2" width="14" height="12" />
      <rect x="2" y="5" width="12" height="8" fill="var(--card)" />
      <rect x="3" y="3" width="2" height="1" fill="var(--card)" />
      <rect x="6" y="3" width="2" height="1" fill="var(--card)" />
      <rect x="4" y="7" width="8" height="1" />
      <rect x="4" y="9" width="5" height="1" />
    </svg>
  );
}

export function PixelCode({ className }) {
  return (
    <svg {...svgProps(className)}>
      <rect x="4" y="4" width="2" height="2" />
      <rect x="2" y="6" width="2" height="4" />
      <rect x="4" y="10" width="2" height="2" />
      <rect x="10" y="4" width="2" height="2" />
      <rect x="12" y="6" width="2" height="4" />
      <rect x="10" y="10" width="2" height="2" />
      <rect x="7" y="9" width="2" height="3" />
      <rect x="8" y="4" width="1" height="5" />
    </svg>
  );
}

export function PixelPalette({ className }) {
  return (
    <svg {...svgProps(className)}>
      <rect x="4" y="2" width="8" height="2" />
      <rect x="2" y="4" width="12" height="7" />
      <rect x="4" y="11" width="5" height="3" />
      <rect x="4" y="5" width="2" height="2" fill="var(--card)" />
      <rect x="8" y="5" width="2" height="2" fill="var(--card)" />
      <rect x="10" y="8" width="2" height="2" fill="var(--card)" />
    </svg>
  );
}

export function PixelPhone({ className }) {
  return (
    <svg {...svgProps(className)}>
      <rect x="4" y="1" width="8" height="14" />
      <rect x="5" y="3" width="6" height="8" fill="var(--card)" />
      <rect x="7" y="12" width="2" height="2" fill="var(--card)" />
    </svg>
  );
}

export function PixelDatabase({ className }) {
  return (
    <svg {...svgProps(className)}>
      <rect x="2" y="2" width="12" height="3" />
      <rect x="2" y="6" width="12" height="3" />
      <rect x="2" y="10" width="12" height="4" />
      <rect x="4" y="3" width="3" height="1" fill="var(--card)" />
      <rect x="4" y="7" width="3" height="1" fill="var(--card)" />
      <rect x="4" y="11" width="3" height="1" fill="var(--card)" />
    </svg>
  );
}

export function PixelTerminal({ className }) {
  return (
    <svg {...svgProps(className)}>
      <rect x="1" y="2" width="14" height="12" />
      <rect x="2" y="3" width="12" height="10" fill="var(--card)" />
      <rect x="4" y="5" width="2" height="1" />
      <rect x="5" y="6" width="2" height="2" />
      <rect x="4" y="8" width="2" height="1" />
      <rect x="8" y="9" width="4" height="1" />
    </svg>
  );
}

export function PixelDoc({ className }) {
  return (
    <svg {...svgProps(className)}>
      <rect x="3" y="1" width="8" height="14" />
      <rect x="11" y="3" width="2" height="12" />
      <rect x="4" y="2" width="6" height="12" fill="var(--card)" />
      <rect x="10" y="4" width="2" height="10" fill="var(--card)" />
      <rect x="5" y="5" width="6" height="1" />
      <rect x="5" y="8" width="6" height="1" />
      <rect x="5" y="11" width="4" height="1" />
    </svg>
  );
}

export function PixelMail({ className }) {
  return (
    <svg {...svgProps(className)}>
      <rect x="1" y="3" width="14" height="10" />
      <rect x="2" y="4" width="12" height="8" fill="var(--card)" />
      <rect x="2" y="4" width="2" height="2" />
      <rect x="4" y="6" width="2" height="2" />
      <rect x="6" y="7" width="4" height="2" />
      <rect x="10" y="6" width="2" height="2" />
      <rect x="12" y="4" width="2" height="2" />
    </svg>
  );
}

export function PixelImage({ className }) {
  return (
    <svg {...svgProps(className)}>
      <rect x="1" y="2" width="14" height="12" />
      <rect x="2" y="3" width="12" height="10" fill="var(--card)" />
      <rect x="4" y="5" width="2" height="2" />
      <rect x="3" y="10" width="3" height="2" />
      <rect x="5" y="8" width="3" height="4" />
      <rect x="8" y="9" width="2" height="3" />
      <rect x="10" y="7" width="3" height="5" />
    </svg>
  );
}

export function PixelFilm({ className }) {
  return (
    <svg {...svgProps(className)}>
      <rect x="1" y="3" width="14" height="10" />
      <rect x="3" y="5" width="10" height="6" fill="var(--card)" />
      <rect x="2" y="4" width="1" height="1" fill="var(--card)" />
      <rect x="13" y="4" width="1" height="1" fill="var(--card)" />
      <rect x="2" y="7" width="1" height="1" fill="var(--card)" />
      <rect x="13" y="7" width="1" height="1" fill="var(--card)" />
      <rect x="2" y="10" width="1" height="1" fill="var(--card)" />
      <rect x="13" y="10" width="1" height="1" fill="var(--card)" />
      <rect x="7" y="6" width="1" height="4" />
      <rect x="8" y="7" width="2" height="2" />
    </svg>
  );
}

export function PixelDisc({ className }) {
  return (
    <svg {...svgProps(className)}>
      <rect x="4" y="1" width="8" height="2" />
      <rect x="2" y="3" width="12" height="10" />
      <rect x="4" y="13" width="8" height="2" />
      <rect x="6" y="6" width="4" height="4" fill="var(--card)" />
      <rect x="7" y="7" width="2" height="2" />
    </svg>
  );
}

export function PixelGamepad({ className }) {
  return (
    <svg {...svgProps(className)}>
      <rect x="1" y="4" width="14" height="8" />
      <rect x="2" y="5" width="12" height="6" fill="var(--card)" />
      <rect x="4" y="6" width="1" height="4" />
      <rect x="3" y="7" width="3" height="2" />
      <rect x="10" y="7" width="1" height="1" />
      <rect x="12" y="8" width="1" height="1" />
    </svg>
  );
}

export function PixelBriefcase({ className }) {
  return (
    <svg {...svgProps(className)}>
      <rect x="5" y="2" width="6" height="2" />
      <rect x="6" y="3" width="4" height="1" fill="var(--card)" />
      <rect x="1" y="4" width="14" height="10" />
      <rect x="2" y="6" width="12" height="7" fill="var(--card)" />
      <rect x="2" y="8" width="12" height="1" />
      <rect x="7" y="7" width="2" height="3" />
    </svg>
  );
}

export function PixelUser({ className }) {
  return (
    <svg {...svgProps(className)}>
      <rect x="5" y="2" width="6" height="5" />
      <rect x="4" y="8" width="8" height="2" />
      <rect x="2" y="10" width="12" height="4" />
    </svg>
  );
}

export function PixelSun({ className }) {
  return (
    <svg {...svgProps(className)}>
      <rect x="7" y="1" width="2" height="2" />
      <rect x="7" y="13" width="2" height="2" />
      <rect x="1" y="7" width="2" height="2" />
      <rect x="13" y="7" width="2" height="2" />
      <rect x="3" y="3" width="2" height="2" />
      <rect x="11" y="3" width="2" height="2" />
      <rect x="3" y="11" width="2" height="2" />
      <rect x="11" y="11" width="2" height="2" />
      <rect x="5" y="5" width="6" height="6" />
    </svg>
  );
}

export function PixelMoon({ className }) {
  return (
    <svg {...svgProps(className)}>
      <rect x="5" y="2" width="4" height="2" />
      <rect x="3" y="4" width="3" height="8" />
      <rect x="5" y="12" width="6" height="2" />
      <rect x="9" y="10" width="4" height="2" />
      <rect x="6" y="4" width="2" height="6" />
      <rect x="8" y="8" width="2" height="2" />
    </svg>
  );
}
