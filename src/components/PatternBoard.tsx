/** Shows "2, 6, 12" as tiles, with an empty tile for the missing item. */
export function PatternBoard({ pattern }: { pattern: string }) {
  const tile = "grid min-h-14 min-w-14 place-items-center rounded-xl px-3 text-xl font-semibold";
  return (
    <ol aria-label="Pattern" className="mb-6 flex flex-wrap gap-2">
      {pattern.split(", ").map((item, i) => (
        <li key={i} className={`${tile} bg-brand text-white shadow-[0_4px_0_var(--color-brand-edge)]`}>{item}</li>
      ))}
      <li aria-label="Missing item" className={`${tile} border-2 border-dashed border-brand`}>?</li>
    </ol>
  );
}
