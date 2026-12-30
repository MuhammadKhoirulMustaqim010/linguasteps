import test from "node:test";
import assert from "node:assert/strict";
import lessons from "../src/lessons.json" with { type: "json" };
import { grade, progress } from "../src/model.ts";
test("Bank soal valid dalam dua bahasa", () => {
  for (const l of lessons)
    for (const q of l.questions) {
      assert.equal(new Set(q.choices).size, 4);
      assert.ok(q.choices[q.answer] && q.reason.id && q.reason.en);
    }
});
test("Satu kesalahan menghasilkan satu soal remedial", () => {
  const qs = lessons[0].questions;
  const result = grade(qs, { 0: 0, 1: 1, 2: 2 });
  assert.equal(result.correct, 2);
  assert.deepEqual(result.missed, [qs[0]]);
});
test("Latihan ulang dan remedial tidak menggandakan progres", () => {
  const entry = { lesson: 0, correct: 3, total: 3, full: true, time: 0 };
  assert.equal(
    progress(
      [
        entry,
        entry,
        { ...entry, lesson: 1, full: false },
        { ...entry, lesson: 2, correct: 2 },
      ],
      4,
    ),
    25,
  );
});
