"use client";

import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnswerArea } from "@/components/AnswerArea";
import { Status } from "@/components/PageHead";
import { api, ApiError, useApi, type Attempt, type Question } from "@/lib/api";

export default function PlayPage() {
  const { attemptId } = useParams<{ attemptId: string }>();
  const router = useRouter();
  const { data, error } = useApi<Attempt>(`/attempts/${encodeURIComponent(attemptId)}`);
  const finished = data?.status === "COMPLETED";

  useEffect(() => {
    if (finished) router.replace(`/result/${attemptId}`);
  }, [finished, attemptId, router]);

  if (!data || finished) {
    return <div className="mx-auto max-w-3xl px-5 py-8"><Status error={error} /></div>;
  }
  return <Game attempt={data} />;
}

function Game({ attempt }: { attempt: Attempt }) {
  const router = useRouter();
  const [questions, setQuestions] = useState(attempt.questions);
  // after a refresh, continue with the first question that has no answer
  const [index, setIndex] = useState(() => {
    const next = attempt.questions.findIndex((q) => q.marks === null);
    return next === -1 ? attempt.questions.length - 1 : next;
  });
  const [chosen, setChosen] = useState<string>();
  const [error, setError] = useState("");
  const [finishing, setFinishing] = useState(false);
  const finishSent = useRef(false);

  const question = questions[index];
  const checked = question.marks !== null;
  const last = questions.every((q) => q.marks !== null);

  const finish = useCallback(async () => {
    if (finishSent.current) return;
    finishSent.current = true;
    setFinishing(true);
    try {
      await api(`/attempts/${attempt.attemptId}/finish`, "POST");
      router.replace(`/result/${attempt.attemptId}`);
    } catch (e) {
      finishSent.current = false;
      setFinishing(false);
      setError((e as Error).message);
    }
  }, [attempt.attemptId, router]);

  const secondsLeft = useCountdown(attempt.secondsLeft, finish);

  async function choose(key: string) {
    setChosen(key);
    setError("");
    try {
      const result = await api<Question>(
        `/attempts/${attempt.attemptId}/questions/${question.no}/answer`, "POST", { answer: key });
      setQuestions((all) => all.map((q) => (q.no === result.no ? result : q)));
    } catch (e) {
      const { code, message } = e as ApiError;
      if (code === "TIME_OVER") return finish();
      // the answer was already saved, for example from another tab
      if (code === "ALREADY_ANSWERED") return window.location.reload();
      setError(message);
    }
    setChosen(undefined);
  }

  const time = `${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, "0")}`;
  const primary =
    "min-h-12 cursor-pointer rounded-lg bg-brand px-7 font-semibold text-white hover:bg-deep disabled:cursor-wait disabled:opacity-60";

  return (
    <>
      <div className="sticky top-0 bg-sun">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-5 py-3">
          <p>
            <span className="font-semibold">{attempt.levelName}</span>
            <br />
            Question {index + 1} of {questions.length}
          </p>
          <p role="timer" aria-label="Time left" className="text-3xl font-semibold tabular-nums">{time}</p>
        </div>
        <div className="h-1.5 bg-white/60">
          <div
            className="h-full bg-brand"
            style={{ width: `${(100 * questions.filter((q) => q.marks !== null).length) / questions.length}%` }}
          />
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-5 py-8">
        <h1 className="mb-6 text-lg leading-relaxed font-medium whitespace-pre-line">{question.prompt}</h1>
        <AnswerArea
          key={question.no}
          gameType={attempt.gameType}
          question={question}
          chosen={chosen}
          onChoose={finishing ? undefined : choose}
        />

        <div aria-live="polite">
          {checked && (
            <p className="mt-6">
              <strong className="font-semibold">{question.marks ? "Right." : "Not quite."}</strong>{" "}
              {question.feedback}
            </p>
          )}
        </div>
        <p role="alert" className="mt-4 text-red-700 empty:hidden">{error}</p>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          {last || secondsLeft === 0 ? (
            <button onClick={finish} disabled={finishing} className={primary}>See result</button>
          ) : checked ? (
            <button
              onClick={() => setIndex(questions.findIndex((q) => q.marks === null))}
              className={primary}
            >
              Next question
            </button>
          ) : null}
          {!last && (
            <button
              onClick={() => window.confirm("End this level? Unanswered questions get 0.") && finish()}
              disabled={finishing}
              className="min-h-12 cursor-pointer px-2 font-semibold text-brand underline"
            >
              End level
            </button>
          )}
        </div>
      </div>
    </>
  );
}

/** Only for display. The server decides when the time is over. */
function useCountdown(seconds: number, onEnd: () => void) {
  const [left, setLeft] = useState(Math.ceil(seconds));
  useEffect(() => {
    const end = Date.now() + seconds * 1000;
    const timer = setInterval(() => {
      const now = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(now);
      if (now === 0) {
        clearInterval(timer);
        onEnd();
      }
    }, 250);
    return () => clearInterval(timer);
  }, [seconds, onEnd]);
  return left;
}
