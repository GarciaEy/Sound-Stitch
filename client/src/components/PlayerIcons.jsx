const svgProps = {
  viewBox: "0 0 24 24",
  fill: "currentColor",
  "aria-hidden": true,
};

export function PlayIcon() {
  return (
    <svg {...svgProps}>
      <path d="M7 4.5v15l13-7.5-13-7.5Z" />
    </svg>
  );
}

export function PauseIcon() {
  return (
    <svg {...svgProps}>
      <rect x="6" y="4.5" width="4" height="15" rx="1" />
      <rect x="14" y="4.5" width="4" height="15" rx="1" />
    </svg>
  );
}

export function PrevIcon() {
  return (
    <svg {...svgProps}>
      <rect x="4" y="5" width="3" height="14" rx="1" />
      <path d="M20 5v14L8.5 12 20 5Z" />
    </svg>
  );
}

export function NextIcon() {
  return (
    <svg {...svgProps}>
      <rect x="17" y="5" width="3" height="14" rx="1" />
      <path d="M4 5v14l11.5-7L4 5Z" />
    </svg>
  );
}
