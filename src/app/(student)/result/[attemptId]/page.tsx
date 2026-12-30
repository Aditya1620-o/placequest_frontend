"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { AnswerArea } from "@/components/AnswerArea";
import { PageHead, Status } from "@/components/PageHead";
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
        <p className="text-6xl font-semibold">{data.percent === null ? "Not scored" : `${data.percent}%`}</p>
        <p className="mt-3 text-lg">
          {passed ? "Passed." : `Not passed yet. You need ${data.passPercent}%.`} {right} of{" "}
          {data.questions.length} right.
        </p>
      </PageHead>
      <div className="mx-auto max-w-5xl px-5 py-8">
        <Link
          href={`/companies/${data.companySlug}`}
          className="inline-flex min-h-12 items-center rounded-lg bg-brand px-6 font-semibold text-white hover:bg-deep"
        >
          Back to map
        </Link>
        <h2 className="mt-10 text-2xl font-semibold">Your answers</h2>
        <ol className="divide-y divide-line">
          {data.questions.map((question) => (
            <li key={question.no} className="py-7">
              <p className="text-soft">
                Question {question.no}, {question.topic}
                {question.answer === null && ", not answered"}
              </p>
              <p className="mt-1 mb-4 font-medium whitespace-pre-line">{question.prompt}</p>
              <AnswerArea gameType={data.gameType} question={question} />
              <p className="mt-4">{question.feedback}</p>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
