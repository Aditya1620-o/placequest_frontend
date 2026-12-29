export function PageHead({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="bg-brand pt-6 pb-10 text-white">
      <div className="mx-auto max-w-5xl px-5">
        <h1 className="text-3xl font-semibold md:text-4xl">{title}</h1>
        <div className="mt-2">{children}</div>
      </div>
    </div>
  );
}

/** Shown while a screen loads, or when loading failed. */
export function Status({ error }: { error?: string }) {
  return error ? (
    <p role="alert" className="text-red-700">{error}</p>
  ) : (
    <p role="status" className="text-soft">Loading…</p>
  );
}
