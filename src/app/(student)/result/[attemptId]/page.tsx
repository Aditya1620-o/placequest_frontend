"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { AnswerArea } from "@/components/AnswerArea";
import { PageHead, Status } from "@/components/PageHead";
import { TopicsToRevise } from "@/components/TopicsToRevise";
import { useApi, type Attempt } from "@/lib/api";

export default function ResultPage() {
  const { attemptId } = useParams<{ attemptId: string }>();
  const router = useRouter();
  const { data, error } = useApi<Attempt>(`/attempts/${encodeURIComponent(attemptId)}`);
  const running = data?.status === "IN_PROGRESS";

  useEffect(() => {
    if (running) router.replace(`/play/${attemptId}`);
  }, [running, attemptId, router]);

  if (!data || running) {
    return <div className="mx-auto max-w-5xl px-5 py-8"><Status error={error} /></div>;
  }

  const passed = data.percent !== null && data.percent >= data.passPercent;
  const right = data.questions.filter((q) => q.marks === q.maxMarks).length;

  return (
    <>
      <PageHead title={data.levelName}>
        <p className={`font-display leading-none ${passed ? "text-leaf" : "text-ink"} ${
          data.percent === null ? "text-5xl" : "text-8xl tabular-nums md:text-9xl"
        }`}>{data.percent === null ? "Not scored" : `${data.percent}%`}</p>
        <p className="mt-3 text-xl">
          {passed ? "Passed." : `Not passed yet. You need ${data.passPercent}%.`} {right} of{" "}
          {data.questions.length} right.
        </p>
      </PageHead>
      <div className="mx-auto max-w-5xl px-5 py-8">
        <Link
          href={`/companies/${data.companySlug}`}
          className="btn btn-sun"
        >
          Back to map
        </Link>
        <TopicsToRevise questions={data.questions} />
        <h2 className="mt-12 font-display text-3xl">Your answers</h2>
        <ol className="mt-5 grid gap-5">
          {data.questions.map((question) => (
            <li key={question.no} className="card p-5 sm:p-8">
              <p className="text-soft">
                Question {question.no}, {question.topic}
                {question.answer === null && ", not answered"}
              </p>
              <p className="mt-1 mb-4 text-lg font-medium whitespace-pre-line">{question.prompt}</p>
              <AnswerArea gameType={data.gameType} question={question} />
              <p className="mt-4">{question.feedback}</p>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
