export function PageHead({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-5xl px-5 pt-10 md:pt-14">
      <h1 className="font-display text-4xl leading-tight text-balance md:text-6xl">{title}</h1>
      <div className="mt-2 text-soft">{children}</div>
    </div>
  );
}

/** Shown while a screen loads, or when loading failed. */
export function Status({ error }: { error?: string }) {
  return error ? (
    <p role="alert" className="card px-5 py-4 text-red-700">{error}</p>
  ) : (
    <p role="status" className="text-soft">Loading…</p>
  );
}
