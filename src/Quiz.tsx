import { useState } from "react";
import { grade, type Question, type Lang } from "./model";

type Props = {
  lang: Lang;
  items: Question[];
  save: (correct: number, total: number, full: boolean) => void;
  next: () => void;
};
export default function Quiz({ lang, items, save, next }: Props) {
  const t = (id: string, en: string) => (lang === "id" ? id : en);
  const [mode, setMode] = useState(0),
    [layout, setLayout] = useState(0),
    [step, setStep] = useState<"setup" | "play" | "done">("setup");
  const [list, setList] = useState(items),
    [at, setAt] = useState(0),
    [picks, setPicks] = useState<Record<number, number>>({});
  const done = step === "done",
    all = list.every((_, i) => picks[i] != null);
  const { missed, correct } = grade(list, picks);
  function begin(q: Question[]) {
    setList(q);
    setPicks({});
    setAt(0);
    setStep("play");
    window.scrollTo(0, 0);
  }
  function move(i: number) {
    setAt(i);
    window.scrollTo(0, 0);
  }
  if (step === "setup")
    return (
      <section className="card tw:grid tw:gap-5">
        <label>
          {t("Koreksi", "Feedback")}
          <select value={mode} onChange={(e) => setMode(+e.target.value)}>
            <option value="0">{t("Langsung", "Instant")}</option>
            <option value="1">
              {t("Setelah selesai", "After submission")}
            </option>
          </select>
        </label>
        <label>
          {t("Tampilan", "Layout")}
          <select value={layout} onChange={(e) => setLayout(+e.target.value)}>
            <option value="0">{t("Satu per halaman", "One at a time")}</option>
            <option value="1">{t("Semua soal", "All questions")}</option>
            <option value="2">CBT</option>
          </select>
        </label>
        <button className="primary" onClick={() => begin(items)}>
          {t("Mulai latihan", "Start practice")}
        </button>
      </section>
    );
  return (
    <>
      {done && (
        <section className="card">
          <h2>
            {t("Hasil", "Score")} · {correct}/{list.length}
          </h2>
          <div className="tw:mt-4 tw:flex tw:flex-wrap tw:gap-2">
            {missed.length > 0 && (
              <button className="primary" onClick={() => begin(missed)}>
                {t("Ulangi kesalahan", "Retry mistakes")}
              </button>
            )}
            <button onClick={() => begin(items)}>
              {t("Ulangi semua", "Restart")}
            </button>
            <button onClick={next}>
              {t("Materi berikutnya", "Next lesson")}
            </button>
          </div>
        </section>
      )}
      {layout === 2 && !done && (
        <div className="tw:mt-4">
          {list.map((_, i) => (
            <button
              key={i}
              className={at === i ? "primary" : ""}
              onClick={() => move(i)}
            >
              {i + 1}
              {picks[i] != null ? " ✓" : ""}
            </button>
          ))}
        </div>
      )}
      {list.map((q, i) => {
        if (!done && layout !== 1 && at !== i) return null;
        const show = done || (!mode && picks[i] != null);
        return (
          <section key={i} className="card">
            <label>
              {t("Soal", "Question")} {i + 1}/{list.length}
            </label>
            <h2 lang="en" className="tw:my-3">
              {q.prompt}
            </h2>
            {q.choices.map((option, j) => (
              <button
                lang="en"
                key={j}
                disabled={show}
                aria-pressed={picks[i] === j}
                className={"answer " + (picks[i] === j ? "selected" : "")}
                onClick={() => setPicks({ ...picks, [i]: j })}
              >
                {String.fromCharCode(65 + j)}. {option}
                {show && q.answer === j ? " ✓" : ""}
              </button>
            ))}
            {show && (
              <div role="status" className="feedback green">
                <b>
                  {q.answer === picks[i]
                    ? t("Benar!", "Correct!")
                    : t("Jawaban tepat", "Correct answer") +
                      " · " +
                      q.choices[q.answer]}
                </b>
                <br />
                {q.reason[lang]}
              </div>
            )}
          </section>
        );
      })}
      {!done && (
        <div className="row tw:mt-5">
          {layout !== 1 && at > 0 && (
            <button onClick={() => move(at - 1)}>{t("Kembali", "Back")}</button>
          )}
          {layout !== 1 && at < list.length - 1 ? (
            <button className="primary" onClick={() => move(at + 1)}>
              {t("Berikutnya", "Next")}
            </button>
          ) : (
            <button
              className="primary"
              disabled={!all}
              onClick={() => {
                save(correct, list.length, list.length === items.length);
                setStep("done");
                window.scrollTo(0, 0);
              }}
            >
              {all
                ? t("Lihat hasil", "See results")
                : t("Lengkapi semua jawaban", "Answer every question")}
            </button>
          )}
        </div>
      )}
    </>
  );
}
