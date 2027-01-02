import type { Question } from "@/lib/api";
import { CodeLinePicker } from "./CodeLinePicker";
import { OptionList } from "./OptionList";
import { PatternBoard } from "./PatternBoard";

/** The part of a question that differs between games. Used while playing and on the result page. */
export function AnswerArea({ gameType, ...answer }: {
  gameType: string;
  question: Question;
  chosen?: string;
  onChoose?: (key: string) => void;
}) {
  const { code } = answer.question;
  if (gameType === "BUG_HUNT") return <CodeLinePicker {...answer} />;
  return (
    <>
      {code && gameType === "PATTERN_QUEST" && <PatternBoard pattern={code} />}
      {code && gameType !== "PATTERN_QUEST" && (
        <pre
          tabIndex={0}
          aria-label="Code"
          className="mb-6 overflow-x-auto rounded-xl border-2 border-line bg-[#f4f9f5] p-4 font-mono text-sm leading-relaxed"
        >
          {code}
        </pre>
      )}
      <OptionList {...answer} />
    </>
  );
}
