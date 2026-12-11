// Small line icons for the member page. aria-hidden: they're decoration.
const lineProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export function HeartIcon() {
  return (
    <svg {...lineProps} strokeWidth={2.2}>
      <path
        d="M12 20s-7-4.4-8.6-9A4.6 4.6 0 0 1 12 7.3 4.6 4.6 0 0 1 20.6 11C19 15.6 12 20 12 20Z"
        fill="#ffc2e3"
      />
    </svg>
  );
}

export function XIcon() {
  return (
    <svg {...lineProps} strokeWidth={3}>
      <path d="M5 5l14 14M19 5 5 19" />
    </svg>
  );
}

export function StarIcon() {
  return (
    <svg {...lineProps}>
      <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />
    </svg>
  );
}

export function NoteIcon() {
  return (
    <svg {...lineProps}>
      <path d="M9 18V5l11-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="17" cy="16" r="3" />
    </svg>
  );
}
