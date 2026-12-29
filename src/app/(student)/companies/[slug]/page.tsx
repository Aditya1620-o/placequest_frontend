"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { PageHead, Status } from "@/components/PageHead";
import { useApi, type CompanyMap, type Level } from "@/lib/api";

const GAMES: Record<string, string> = {
  RAPID_FIRE: "Rapid Fire",
  BUG_HUNT: "Bug Hunt",
  OUTPUT_GUESS: "Output Guess",
  PATTERN_QUEST: "Pattern Quest",
  DEFEND_IT: "Defend It",
  BOSS_ROUND: "Boss Round",
};

export default function CompanyMapPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data, error } = useApi<CompanyMap>(`/companies/${encodeURIComponent(slug)}/levels`);

  return (
    <>
      <PageHead title={data?.company.name ?? "Company map"}>
        {data && <p>Play in any order. Rounds last checked on {showDate(data.company.checkedOn)}.</p>}
      </PageHead>
      <div className="mx-auto max-w-5xl px-5 py-8">
        <Link href="/companies" className="inline-block py-2 font-semibold text-brand underline">
          All companies
        </Link>
        <div className="mt-4">
          {!data && <Status error={error} />}
          {data?.levels.length === 0 && <p>No levels yet.</p>}
          <ol>{data?.levels.map((level) => <LevelRow key={level.id} level={level} />)}</ol>
        </div>
      </div>
    </>
  );
}

function LevelRow({ level }: { level: Level }) {
  const passed = level.bestPercent !== null && level.bestPercent >= level.passPercent;
  return (
    <li className="group relative flex gap-4 pb-8 sm:gap-6">
      <span aria-hidden="true" className="absolute top-6 bottom-0 left-[1.375rem] w-1 bg-line group-last:hidden" />
      <span
        className={`relative grid size-12 shrink-0 place-items-center rounded-full text-xl font-semibold ${
          passed ? "bg-brand text-white" : "bg-sun"
        }`}
      >
        {level.orderNo}
      </span>
      <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-xl font-semibold">{level.name}</h2>
          <p className="text-soft">
            {GAMES[level.gameType] ?? level.gameType}, {level.timeLimitSec} seconds
          </p>
          <p className="text-soft first-letter:uppercase">{level.topics.join(", ")}</p>
          <p className="mt-1 font-medium">
            {level.bestPercent === null
              ? "Not scored yet"
              : `Best score ${level.bestPercent}%${passed ? ", passed" : ""}`}
          </p>
        </div>
        {/* The game itself is build step 4. */}
        <button disabled className="min-h-12 rounded-lg bg-line px-5 font-semibold text-soft">
          Play (coming soon)
        </button>
      </div>
    </li>
  );
}

function showDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}
