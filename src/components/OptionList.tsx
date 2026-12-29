import type { Question } from "@/lib/api";

/** The choices of one question. After it is checked, shows which were right and wrong. */
export function OptionList({ question, chosen, onChoose }: {
  question: Question;
  chosen?: string;
  onChoose?: (key: string) => void;
}) {
  const checked = question.marks !== null;
  return (
    <ul className="grid gap-3">
      {question.options?.map(({ key, text }) => {
        const right = checked && key === question.correctAnswer;
        const wrong = checked && !right && key === question.answer;
        const look = right
          ? "border-green-700 bg-green-50"
          : wrong
            ? "border-red-700 bg-red-50"
            : key === chosen
              ? "border-brand bg-blue-50"
              : "border-line";
        const row = (
          <>
            <span className="font-semibold">{key}</span>
            <span className="min-w-0 flex-1">{text}</span>
            {right && <span className="font-semibold text-green-800">Correct</span>}
            {wrong && <span className="font-semibold text-red-800">Your answer</span>}
          </>
        );
        const box = `flex min-h-12 w-full items-center gap-3 rounded-lg border-2 px-4 py-2.5 text-left ${look}`;
        return (
          <li key={key}>
            {onChoose && !checked ? (
              <button
                onClick={() => onChoose(key)}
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
    </ul>
  );
}
