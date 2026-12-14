// Outbound-link arrow, drawn so it matches the label weight at any size.
export function Arrow() {
  return (
    <svg viewBox="0 0 10 10" width="0.8em" height="0.8em" aria-hidden className="arrow">
      <path d="M2 8 8 2M3.5 2H8v4.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
    </svg>
  );
}
