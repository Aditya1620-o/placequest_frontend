"use client";

import Link from "next/link";
import { PageHead, Status } from "@/components/PageHead";
import { useApi, type Dashboard, type RecentAttempt } from "@/lib/api";

export default function DashboardPage() {
  const { data, error } = useApi<Dashboard>("/dashboard");

  return (
    <>
      <PageHead title="Dashboard">Your weak topics and recent attempts.</PageHead>
      <div className="mx-auto max-w-5xl px-5 py-8">
        {!data && <Status error={error} />}
        {data?.recentAttempts.length === 0 && (
          <div className="card flex flex-col items-start gap-5 p-6 sm:p-8">
            <p className="text-lg">You haven&apos;t played a level yet. Finish one and your progress shows up here.</p>
            <Link href="/companies" className="btn btn-sun">Pick a company</Link>
          </div>
        )}
        {data && data.recentAttempts.length > 0 && (
          <div className="grid items-start gap-10 md:grid-cols-[2fr_3fr] md:gap-8">
            <section>
              <h2 className="font-display text-3xl">Weak topics</h2>
              {data.weakTopics.length === 0 ? (
                <p className="mt-4 text-soft">
                  None right now. A topic is listed after 5 questions if you score below 60% in it.
                </p>
              ) : (
                <ol className="card mt-4 grid gap-5 p-5 sm:p-6">
                  {data.weakTopics.map(({ topic, percent }) => (
                    <li key={topic}>
                      <p className="flex items-baseline justify-between gap-4">
                        <span className="min-w-0 font-medium break-words first-letter:uppercase">{topic}</span>
                        <span className="font-display text-2xl tabular-nums">{percent}%</span>
                      </p>
                      <div aria-hidden="true" className="mt-1 h-3 overflow-hidden rounded-full bg-board">
                        <div className="h-full rounded-full bg-coral" style={{ width: `${percent}%` }} />
                      </div>
                    </li>
                  ))}
                </ol>
              )}
            </section>
            <section>
              <h2 className="font-display text-3xl">Recent attempts</h2>
              <ol className="card mt-4 divide-y-2 divide-board">
                {data.recentAttempts.map((attempt) => <AttemptRow key={attempt.attemptId} attempt={attempt} />)}
              </ol>
            </section>
          </div>
        )}
      </div>
    </>
  );
}

function AttemptRow({ attempt }: { attempt: RecentAttempt }) {
  const { attemptId, percent } = attempt;
  const finished = attempt.status === "COMPLETED";
  const passed = percent !== null && percent >= attempt.passPercent;
  return (
    <li>
      {/* if the time ran out meanwhile, the game screen goes on to the result */}
      <Link
        href={finished ? `/result/${attemptId}` : `/play/${attemptId}`}
        className="flex items-center justify-between gap-4 rounded-[1.25rem] px-5 py-4 hover:bg-[#eef6f0]"
      >
        <span className="min-w-0">
          <span className="block font-semibold break-words">{attempt.levelName}</span>
          <span className="block text-soft">{attempt.companyName}, {showDate(attempt.startedAt)}</span>
        </span>
        <span className="shrink-0 text-right">
          {percent !== null && (
            <span className={`block font-display text-2xl tabular-nums ${passed ? "text-leaf" : ""}`}>{percent}%</span>
          )}
          <span className="block text-sm text-soft">
            {!finished ? "Not finished" : percent === null ? "Not scored" : passed ? "Passed" : "Not passed"}
          </span>
        </span>
      </Link>
    </li>
  );
}

function showDate(time: string) {
  return new Date(time).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
