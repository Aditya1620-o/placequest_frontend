"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { isReady, PlayButton } from "@/components/PlayButton";
import { PageHead, Status } from "@/components/PageHead";
import { Pawn } from "@/components/Pawn";
import { useApi, type CompanyMap, type Level } from "@/lib/api";

const GAMES: Record<string, string> = {
  RAPID_FIRE: "Rapid Fire",
  BUG_HUNT: "Bug Hunt",
  OUTPUT_GUESS: "Output Guess",
  PATTERN_QUEST: "Pattern Quest",
  DEFEND_IT: "Defend It",
  BOSS_ROUND: "Boss Round",
};

// the colour of each game's label
const COLOURS: Record<string, string> = {
  RAPID_FIRE: "bg-coral",
  BUG_HUNT: "bg-leaf",
  OUTPUT_GUESS: "bg-plum",
  PATTERN_QUEST: "bg-brand",
};

export default function CompanyMapPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data, error } = useApi<CompanyMap>(`/companies/${encodeURIComponent(slug)}/levels`);

  // the first level that can be played and is not passed yet stands out
  const nextId = data?.levels.find((level) => isReady(level) && !isPassed(level))?.id;

  return (
    <>
      <PageHead title={data?.company.name ?? "Company map"}>
        {data && <p>Play in any order. Rounds last checked on {showDate(data.company.checkedOn)}.</p>}
      </PageHead>
      <div className="mx-auto max-w-5xl px-5 py-8">
        <Link href="/companies" className="inline-block py-2 font-semibold underline">
          All companies
        </Link>
        <div className="mt-10">
          {!data && <Status error={error} />}
          {data?.levels.length === 0 && <p>No levels yet.</p>}
          <ol>{data?.levels.map((level, i) => (
            <LevelRow key={level.id} level={level} next={level.id === nextId} left={i % 2 === 0} />
          ))}</ol>
        </div>
      </div>
    </>
  );
}

function isPassed(level: Level) {
  return level.bestPercent !== null && level.bestPercent >= level.passPercent;
}

/**
 * One space on the board. The road bends from side to side, and on wide screens the cards
 * change sides with it. `left` is the side of the road this space is on.
 */
function LevelRow({ level, next, left }: { level: Level; next: boolean; left: boolean }) {
  const passed = isPassed(level);
  return (
    <li className="group relative grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-3 pb-10 last:pb-0 md:grid-cols-[minmax(0,1fr)_13rem_minmax(0,1fr)] md:gap-x-4">
      <div className="relative md:col-start-2 md:row-start-1">
        <Road left={left} done={passed} />
        <span
          className={`absolute top-4 grid size-14 -translate-x-1/2 place-items-center rounded-full font-display text-2xl ${
            left ? "left-[38%] md:left-[22%]" : "left-[62%] md:left-[78%]"
          } ${
            passed
              ? "bg-leaf text-white shadow-[0_5px_0_var(--color-leaf-edge)]"
              : next
                ? "bg-sun shadow-[0_5px_0_var(--color-sun-edge)]"
                : "bg-white shadow-[0_5px_0_var(--color-line)]"
          }`}
        >
          {level.orderNo}
          {next && <Pawn className="pawn-drop absolute -top-11 left-5 h-14 w-10" />}
        </span>
      </div>
      <div
        className={`card flex min-w-0 flex-col items-start gap-4 p-5 md:row-start-1 md:p-6 ${
          left ? "md:col-start-1" : "md:col-start-3"
        } ${next ? "outline-4 outline-sun" : ""}`}
      >
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className={`rounded-md px-2 py-0.5 text-sm font-medium text-white ${COLOURS[level.gameType] ?? "bg-soft"}`}>
              {GAMES[level.gameType] ?? level.gameType}
            </span>
            {next && <span className="font-semibold">Up next</span>}
          </p>
          <h2 className="mt-3 font-display text-2xl leading-tight break-words md:text-3xl">{level.name}</h2>
          <p className="mt-1 text-soft">{level.timeLimitSec} seconds</p>
          <p className="text-soft first-letter:uppercase">{level.topics.join(", ")}</p>
          <p className="mt-2 font-medium">
            {level.bestPercent === null
              ? "Not scored yet"
              : `Best score ${level.bestPercent}%${passed ? ", passed" : ""}`}
          </p>
        </div>
        <PlayButton level={level} main={next} />
      </div>
    </li>
  );
}

/** The road from this space to the next one. It turns yellow when this level is passed. */
function Road({ left, done }: { left: boolean; done: boolean }) {
  const bend = (from: number, to: number) => `M${from} 0C${from} 55 ${to} 45 ${to} 100`;
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute top-11 left-0 h-[calc(100%+2.5rem)] w-full overflow-visible group-last:hidden"
    >
      {[
        { path: left ? bend(38, 62) : bend(62, 38), show: "md:hidden" },
        { path: left ? bend(22, 78) : bend(78, 22), show: "max-md:hidden" },
      ].map(({ path, show }) => (
        <g key={show} className={show} fill="none">
          <path d={path} vectorEffect="non-scaling-stroke" strokeWidth="26" className={done ? "stroke-sun" : "stroke-road"} />
          <path
            d={path} vectorEffect="non-scaling-stroke" strokeWidth="3" strokeDasharray="10 12"
            className={done ? "stroke-sun-edge" : "stroke-line"}
          />
        </g>
      ))}
    </svg>
  );
}

function showDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}
