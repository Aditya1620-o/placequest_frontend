import type { Question } from "@/lib/api";
import { answerLook } from "@/lib/answerLook";

/** Code where the student picks the line with the bug. The answer is the line number. */
export function CodeLinePicker({ question, chosen, onChoose }: {
  question: Question;
  chosen?: string;
  onChoose?: (line: string) => void;
}) {
  const checked = question.marks !== null;
  return (
    <ol className="grid gap-1 rounded-xl border-2 border-line bg-[#f4f9f5] p-2 font-mono text-sm">
      {question.code?.split("\n").map((code, i) => {
        const line = String(i + 1);
        const { right, wrong, look } = answerLook(question, line, chosen);
        const row = (
          <>
            <span className="w-5 shrink-0 text-right text-soft">{line}</span>
            <span className="min-w-0 flex-1 break-words whitespace-pre-wrap">{code}</span>
            {right && <span className="font-sans font-semibold text-green-800">Bug</span>}
            {wrong && <span className="font-sans font-semibold text-red-800">Your answer</span>}
          </>
        );
        const box = `flex min-h-11 w-full items-center gap-3 rounded-md border-2 px-2 py-1 text-left ${
          look === "border-line" ? "border-transparent" : look
        }`;
        return (
          <li key={line}>
            {onChoose && !checked ? (
              <button
                onClick={() => onChoose(line)}
                disabled={chosen !== undefined}
                className={`${box} cursor-pointer hover:border-brand disabled:cursor-wait`}
              >
                {row}
              </button>
            ) : (
              <div className={box}>{row}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
