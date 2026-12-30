export type Lang = "id" | "en";
export type Question = {
  prompt: string;
  choices: string[];
  answer: number;
  reason: Record<Lang, string>;
};
export type Result = {
  lesson: number;
  correct: number;
  total: number;
  time: number;
  full: boolean;
};
export function grade(items: Question[], picks: Record<number, number>) {
  const missed = items.filter((item, i) => item.answer !== picks[i]);
  return { missed, correct: items.length - missed.length };
}
export function progress(results: Result[], count: number) {
  const passed = new Set(
    results
      .filter((r) => r.full && r.correct / r.total >= 0.8)
      .map((r) => r.lesson),
  );
  return Math.round((100 * passed.size) / count);
}
