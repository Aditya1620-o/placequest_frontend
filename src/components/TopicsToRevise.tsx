import type { Question } from "@/lib/api";

/** Topics of one attempt where marks were lost, weakest first. */
export function TopicsToRevise({ questions }: { questions: Question[] }) {
  const topics = new Map<string, { marks: number; max: number }>();
  for (const { topic, marks, maxMarks } of questions) {
    if (marks === null) continue; // could not be checked
    const sum = topics.get(topic) ?? { marks: 0, max: 0 };
    topics.set(topic, { marks: sum.marks + marks, max: sum.max + maxMarks });
  }
  if (topics.size === 0) return null;
  const lost = [...topics]
    .filter(([, sum]) => sum.marks < sum.max)
    .sort(([, a], [, b]) => a.marks / a.max - b.marks / b.max);

  return (
    <section className="mt-12">
      <h2 className="font-display text-3xl">Topics to revise</h2>
      {lost.length === 0 ? (
        <p className="mt-3">Nothing to revise. You got full marks.</p>
      ) : (
        <ul className="mt-4 flex flex-wrap gap-4">
          {lost.map(([topic, { marks, max }]) => (
            <li key={topic} className="card px-5 py-3">
              <span className="block font-semibold first-letter:uppercase">{topic}</span>
              <span className="text-soft">{marks} of {max} marks</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
