"use client";

import Link from "next/link";
import { PageHead, Status } from "@/components/PageHead";
import { useApi, type Company } from "@/lib/api";

export default function CompaniesPage() {
  const { data, error } = useApi<Company[]>("/companies");

  return (
    <>
      <PageHead title="Pick a company">Each one is a map of its hiring rounds.</PageHead>
      <div className="mx-auto max-w-5xl px-5 py-8">
        {!data && <Status error={error} />}
        {data?.length === 0 && <p>No companies yet.</p>}
        <ul className="grid gap-4 sm:grid-cols-2">
          {data?.map((company) => (
            <li key={company.slug}>
              <Link
                href={`/companies/${company.slug}`}
                className="flex min-h-36 flex-col justify-between rounded-xl bg-sun p-5 hover:bg-[#ffc71a]"
              >
                <span className="text-2xl font-semibold">{company.name}</span>
                <span className="flex items-end justify-between gap-3">
                  {company.levelCount} {company.levelCount === 1 ? "level" : "levels"}
                  <span className="font-semibold">Open map →</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
