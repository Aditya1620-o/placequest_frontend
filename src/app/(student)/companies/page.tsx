"use client";

import Link from "next/link";
import { PageHead, Status } from "@/components/PageHead";
import { useApi, type Company } from "@/lib/api";

// Each box on the shelf gets the next colour.
const LIDS = ["bg-brand", "bg-coral", "bg-leaf", "bg-plum"];

export default function CompaniesPage() {
  const { data, error } = useApi<Company[]>("/companies");

  return (
    <>
      <PageHead title="Pick a company">Each one is a map of its hiring rounds.</PageHead>
      <div className="mx-auto max-w-5xl px-5 py-8">
        {!data && <Status error={error} />}
        {data?.length === 0 && <p>No companies yet.</p>}
        <ul className="grid gap-5 sm:grid-cols-2">
          {data?.map((company, i) => (
            <li key={company.slug}>
              <Link
                href={`/companies/${company.slug}`}
                className="card flex h-full flex-col overflow-hidden transition-transform hover:-translate-y-1"
              >
                <span className={`flex min-h-44 flex-1 flex-col justify-between gap-6 p-6 text-white ${LIDS[i % LIDS.length]}`}>
                  <span className="font-display text-4xl break-words">{company.name}</span>
                  <Spaces count={company.levelCount} />
                </span>
                <span className="flex items-center justify-between gap-3 p-5 text-soft">
                  {company.levelCount} {company.levelCount === 1 ? "level" : "levels"}
                  <span className="btn btn-sun">Open map</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

/** A small row of board spaces, one for each level. */
function Spaces({ count }: { count: number }) {
  return (
    <span aria-hidden="true" className="flex flex-wrap items-center gap-y-2">
      {Array.from({ length: count }, (_, i) => (
        <span key={i} className="flex items-center">
          {i > 0 && <span className="h-1.5 w-6 bg-white/45" />}
          <span className="size-5 rounded-full bg-white" />
        </span>
      ))}
    </span>
  );
}
