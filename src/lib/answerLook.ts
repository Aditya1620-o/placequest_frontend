import type { Question } from "@/lib/api";

/** Colours for one possible answer. Nothing is right or wrong until the server has checked it. */
export function answerLook(question: Question, key: string, chosen?: string) {
  const checked = question.marks !== null;
  const right = checked && key === question.correctAnswer;
  const wrong = checked && !right && key === question.answer;
  const look = right
    ? "border-green-700 bg-green-50"
    : wrong
      ? "border-red-700 bg-red-50"
      : key === chosen
        ? "border-brand bg-blue-50"
        : "border-line";
  return { right, wrong, look };
}
