/** The student's playing piece. Its foot is at the bottom centre of the drawing. */
export function Pawn(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 40 56" aria-hidden="true" {...props}>
      <path d="M4 48c0-7 9-9 10-22h12c1 13 10 15 10 22v3c0 3-7 5-16 5S4 54 4 51z" fill="#94200f" />
      <path d="M4 46c0-7 9-9 10-22h12c1 13 10 15 10 22 0 3-7 5-16 5S4 49 4 46z" fill="#cf3526" />
      <circle cx="20" cy="14" r="12" fill="#cf3526" />
      <circle cx="16" cy="10" r="3.5" fill="#fff" fillOpacity="0.55" />
    </svg>
  );
}
