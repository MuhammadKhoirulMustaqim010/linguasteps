import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  BookOpen,
  PenLine,
  ChartColumn,
  House,
  Globe,
  Moon,
  Sun,
  Monitor,
  ArrowRight,
  ChevronRight,
  Clock,
  Languages,
  Notebook,
  BookOpenCheck,
} from "lucide-react";
import lessons from "./lessons.json";
import Quiz from "./Quiz";
import { progress, type Result, type Lang } from "./model";
const brand = "LinguaSteps";
const icons = [BookOpen, Clock, Languages, Notebook];
type Page = "dashboard" | "lesson" | "practice" | "stats" | "home" | "guest";
function useLocal<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      return JSON.parse(localStorage.getItem(key) ?? "null") ?? initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      console.warn("Storage unavailable");
    }
  }, [key, value]);
  return [value, setValue] as const;
}
export default function App() {
  const [lang, setLang] = useLocal<Lang>("ls.lang", "id"),
    [theme, setTheme] = useLocal("ls.theme", 0),
    [results, setResults] = useLocal<Result[]>("ls.results", []);
  const [page, setPage] = useState<Page>("dashboard"),
    [index, setIndex] = useLocal("ls.lesson", 0);
  const t = (id: string, en: string) => (lang === "id" ? id : en);
  const current = lessons[index] ?? lessons[0];
  function go(p: Page, i = index) {
    setPage(p);
    setIndex(i);
    window.scrollTo(0, 0);
  }
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = brand;
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () =>
      document.body.classList.toggle(
        "dark",
        theme === 1 || (theme === 2 && system.matches),
      );
    update();
    system.addEventListener("change", update);
    return () => system.removeEventListener("change", update);
  }, [lang, theme]);
  const nav = [
    ["dashboard", LayoutDashboard, t("Dasbor", "Dashboard")],
    ["lesson", BookOpen, t("Materi", "Lessons")],
    ["practice", PenLine, t("Latihan", "Practice")],
    ["stats", ChartColumn, t("Statistik", "Statistics")],
  ] as const;
  const menu = nav.map(([p, Icon, label]) => (
    <button
      key={p}
      className={page === p ? "active" : ""}
      onClick={() => go(p)}
    >
      <Icon />
      {label}
    </button>
  ));
  const Theme = [Moon, Sun, Monitor][theme];
  const logo = (
    <button className="brand" aria-label={brand} onClick={() => go("home")}>
      <BookOpenCheck color="#10b981" />
      {brand.slice(0, 6)}
      <span>{brand.slice(6)}</span>
    </button>
  );
  const tools = (
    <div className="flex">
      <button onClick={() => setLang(lang === "id" ? "en" : "id")}>
        <Globe />
        {lang.toUpperCase()}
      </button>
      <button
        title={
          t("Tema", "Theme") +
          " · " +
          [t("Terang", "Light"), t("Gelap", "Dark"), t("Sistem", "System")][
            theme
          ]
        }
        onClick={() => setTheme((theme + 1) % 3)}
      >
        <Theme />
      </button>
      <button aria-label={t("Tamu", "Guest")} onClick={() => go("guest")}>
        <span className="avatar">P</span>
        <span className="desk">{t("Tamu", "Guest")}</span>
      </button>
    </div>
  );
  const list = lessons.map((lesson, i) => {
    const Icon = icons[i % 4];
    return (
      <button key={i} className="item" onClick={() => go("lesson", i)}>
        <span className={"icon " + ["", "green", "purple", "gold"][i % 4]}>
          <Icon />
        </span>
        <span className="grow">
          {lesson.title}
          <small>
            {lesson.questions.length} {t("soal", "questions")}{" "}
            {results.some(
              (r) => r.lesson === i && r.full && r.correct / r.total >= 0.8,
            )
              ? "✓"
              : ""}
          </small>
        </span>
        <ChevronRight />
      </button>
    );
  });
  const total = results.reduce((s, r) => s + r.total, 0),
    correct = results.reduce((s, r) => s + r.correct, 0),
    pct = progress(results, lessons.length);
  const metrics = (
    <div className="metrics">
      {[
        [results.length, t("Sesi", "Sessions")],
        [total, t("Soal", "Questions")],
        [
          total ? Math.round((100 * correct) / total) + "%" : "—",
          t("Akurasi", "Accuracy"),
        ],
      ].map(([v, k]) => (
        <div key={k}>
          <b>{v}</b>
          <small>{k}</small>
        </div>
      ))}
    </div>
  );
  const days = Array.from({ length: 7 }, (_, i) => {
    const day = new Date();
    day.setDate(day.getDate() - 6 + i);
    return {
      day,
      n: results
        .filter((r) => new Date(r.time).toDateString() === day.toDateString())
        .reduce((s, r) => s + r.total, 0),
    };
  });
  const start = (
    <button className="primary" onClick={() => go("practice")}>
      {t("Mulai latihan", "Start practice")}
      <ArrowRight />
    </button>
  );
  if (page === "home" || page === "guest")
    return (
      <>
        <header>
          {logo}
          {tools}
        </header>
        {page === "home" ? (
          <div className="landing">
            <div className="hero">
              <label>{brand}</label>
              <h1>
                {t(
                  "Bahasa Inggris, langkah demi langkah.",
                  "Small steps. Better English.",
                )}
              </h1>
              <p>
                {t(
                  "Pelajari konsep, kerjakan latihan, dan ulangi soal yang salah.",
                  "Learn concepts, practice and retry missed questions.",
                )}
              </p>
              <button className="primary" onClick={() => go("dashboard")}>
                {t("Buka dasbor", "Open dashboard")}
                <ArrowRight />
              </button>
            </div>
            <br />
            {list}
          </div>
        ) : (
          <main className="wide">
            <div className="card">
              <h1>{t("Mode tamu", "Guest mode")}</h1>
              <p>
                {t(
                  "Hasil tersimpan di browser ini. Login email dan Google akan hadir pada tahap integrasi Supabase.",
                  "Results are stored in this browser. Email and Google sign-in are planned for the Supabase phase.",
                )}
              </p>
              <br />
              <button className="primary" onClick={() => go("dashboard")}>
                {t("Kembali ke dasbor", "Back to dashboard")}
              </button>
            </div>
          </main>
        )}
      </>
    );
  return (
    <>
      <aside>
        {logo}
        <nav>
          <label>{t("Menu utama", "Main menu")}</label>
          {menu}
        </nav>
        <footer>
          <button className="item" onClick={() => go("home")}>
            <House />
            {t("Beranda", "Home")}
          </button>
        </footer>
      </aside>
      <nav className="mobile">{menu}</nav>
      <div className="app">
        <header>
          <strong>{nav.find((n) => n[0] === page)?.[2]}</strong>
          <div className="mobile">{logo}</div>
          {tools}
        </header>
        <main>
          {page === "dashboard" && (
            <>
              <h1>{t("Selamat datang, Pelajar!", "Welcome, Learner!")}</h1>
              <p>
                {t(
                  "Sedikit latihan hari ini, selangkah lebih dekat ke targetmu.",
                  "A little practice today brings you closer to your goal.",
                )}
              </p>
              <div className="grid">
                <section className="stack">
                  <div className="hero">
                    <label>
                      {t("Progres jalur belajar", "Learning path progress")}
                    </label>
                    <h1>{current.title}</h1>
                    <p>
                      {index === 3
                        ? "General English"
                        : "TOEFL ITP · Structure"}
                    </p>
                    <div className="flex">
                      <div className="track">
                        <i style={{ width: pct + "%" }} />
                      </div>
                      {pct}%
                    </div>
                    <button className="primary" onClick={() => go("lesson")}>
                      {t("Lanjut belajar", "Continue")}
                      <ArrowRight />
                    </button>
                  </div>
                  <div className="card">
                    <h2>{t("Jalur belajar", "Learning path")}</h2>
                    {list}
                  </div>
                </section>
                <section className="stack">
                  <div className="card">
                    <h2>{t("Aktivitas", "Activity")}</h2>
                    <p>
                      {t(
                        "Jumlah soal dalam 7 hari terakhir",
                        "Questions in the last 7 days",
                      )}
                    </p>
                    <div className="bars">
                      {days.map(({ day, n }, i) => (
                        <div key={i}>
                          <small>{n}</small>
                          <span>
                            <i
                              className={i === 6 ? "today" : ""}
                              style={{
                                height:
                                  (100 * n) /
                                    Math.max(1, ...days.map((d) => d.n)) +
                                  "%",
                              }}
                            />
                          </span>
                          <small>
                            {day
                              .toLocaleDateString(lang, { weekday: "short" })
                              .slice(0, 3)}
                          </small>
                        </div>
                      ))}
                    </div>
                    {metrics}
                  </div>
                  <div className="card">
                    <h2>{t("Target penguasaan", "Mastery goal")}</h2>
                    <p>
                      {t(
                        "Raih minimal 80% dalam satu latihan lengkap untuk menandai materi selesai.",
                        "Score at least 80% in a full exercise to complete each lesson.",
                      )}
                    </p>
                    <br />
                    {start}
                  </div>
                </section>
              </div>
            </>
          )}
          {page === "lesson" && (
            <div className="wide">
              <h1>{current.title}</h1>
              <section className="card">
                <p>{current.summary[lang]}</p>
                <br />
                {start}
              </section>
              <section className="card">{list}</section>
            </div>
          )}
          {page === "practice" && (
            <div className="wide">
              <h1>{current.title}</h1>
              <Quiz
                key={index}
                lang={lang}
                items={current.questions}
                save={(correct, total, full) =>
                  setResults([
                    { lesson: index, time: Date.now(), correct, total, full },
                    ...results,
                  ])
                }
                next={() => go("lesson", (index + 1) % lessons.length)}
              />
            </div>
          )}
          {page === "stats" && (
            <div className="wide">
              <h1>{t("Riwayat latihan", "Practice history")}</h1>
              <div className="card">
                {metrics}
                <br />
                {results.length
                  ? results.map((r, i) => (
                      <button
                        key={i}
                        className="item"
                        onClick={() => go("practice", r.lesson)}
                      >
                        <span className="grow">
                          {lessons[r.lesson]?.title}
                          <small>
                            {new Date(r.time).toLocaleString(lang)} ·{" "}
                            {r.full
                              ? t("Lengkap", "Full")
                              : t("Remedial", "Retry")}
                          </small>
                        </span>
                        {r.correct}/{r.total}
                      </button>
                    ))
                  : start}
              </div>
            </div>
          )}
        </main>
      </div>
    </>
  );
}
