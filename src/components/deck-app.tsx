import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Layers,
  RotateCcw,
  Shuffle,
  Trash2,
} from "lucide-react";
import {
  CARDS,
  SUBJECTS,
  YIELDS,
  filterCards,
  shuffle,
  type Card,
  type Subject,
  type YieldLevel,
} from "@/data/cards";
import { Button } from "@/components/ui/button";
import { FlashCard } from "@/components/flash-card";
import { clearProgress, getProgress, setGrade, type Grade, type ProgressMap } from "@/lib/progress";
import { cn } from "@/lib/utils";

type View = "home" | "study" | "done";

function emptySubjects(): Set<Subject> {
  return new Set(SUBJECTS.map((s) => s.id));
}
function emptyYields(): Set<YieldLevel> {
  return new Set(["high", "mid"]);
}

export function DeckApp() {
  const [view, setView] = useState<View>("home");
  const [subjects, setSubjects] = useState<Set<Subject>>(emptySubjects);
  const [yields, setYields] = useState<Set<YieldLevel>>(emptyYields);
  const [formulaFirst, setFormulaFirst] = useState(false);
  const [queue, setQueue] = useState<Card[]>([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [progress, setProgress] = useState<ProgressMap>({});
  const [sessionKnown, setSessionKnown] = useState(0);
  const [sessionAgain, setSessionAgain] = useState(0);

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  const pool = useMemo(
    () => filterCards({ subjects, yields }),
    [subjects, yields],
  );

  const counts = useMemo(() => {
    let known = 0;
    let learning = 0;
    for (const card of CARDS) {
      const g = progress[card.id];
      if (g === "known") known += 1;
      else if (g === "learning") learning += 1;
    }
    return { known, learning, total: CARDS.length };
  }, [progress]);

  function toggleSubject(id: Subject) {
    setSubjects((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        if (next.size === 1) return next;
        next.delete(id);
      } else next.add(id);
      return next;
    });
  }

  function toggleYield(id: YieldLevel) {
    setYields((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        if (next.size === 1) return next;
        next.delete(id);
      } else next.add(id);
      return next;
    });
  }

  function startSession() {
    const deck = shuffle(pool);
    if (deck.length === 0) return;
    setQueue(deck);
    setIndex(0);
    setFlipped(false);
    setSessionKnown(0);
    setSessionAgain(0);
    setView("study");
  }

  function gradeCurrent(grade: Grade) {
    const card = queue[index];
    if (!card) return;
    setProgress(setGrade(card.id, grade));
    if (grade === "known") setSessionKnown((n) => n + 1);
    else setSessionAgain((n) => n + 1);
    go(index + 1);
  }

  function go(nextIndex: number) {
    if (nextIndex >= queue.length) {
      setView("done");
      return;
    }
    if (nextIndex < 0) return;
    setIndex(nextIndex);
    setFlipped(false);
  }

  useEffect(() => {
    if (view !== "study") return;
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === "Space" || e.key === "Enter") {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        go(index + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(index - 1);
      } else if (e.key === "1" || e.key === "j" || e.key === "J") {
        e.preventDefault();
        gradeCurrent("learning");
      } else if (e.key === "2" || e.key === "k" || e.key === "K") {
        e.preventDefault();
        gradeCurrent("known");
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, index, queue]);

  const card = queue[index];
  const remaining = Math.max(queue.length - index, 0);

  return (
    <div className="mx-auto flex min-h-dvh max-w-5xl flex-col px-4 py-6 sm:px-6 sm:py-10">
      <header className="mb-8 flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
            MCAT equations
          </p>
          <h1 className="mt-1 font-display text-3xl font-medium tracking-tight text-fg sm:text-4xl">
            Yield Deck
          </h1>
        </div>
        <div className="rounded-xl bg-surface px-3 py-2 text-right shadow-[var(--shadow-border)]">
          <p className="text-[11px] uppercase tracking-[0.14em] text-muted">Mastered</p>
          <p className="font-display text-xl tabular-nums text-fg">
            {counts.known}
            <span className="text-muted">/{counts.total}</span>
          </p>
        </div>
      </header>

      {view === "home" ? (
        <Home
          subjects={subjects}
          yields={yields}
          poolSize={pool.length}
          formulaFirst={formulaFirst}
          counts={counts}
          onToggleSubject={toggleSubject}
          onToggleYield={toggleYield}
          onFormulaFirst={setFormulaFirst}
          onStart={startSession}
          onReset={() => {
            clearProgress();
            setProgress({});
          }}
        />
      ) : null}

      {view === "study" && card ? (
        <Study
          card={card}
          index={index}
          total={queue.length}
          remaining={remaining}
          flipped={flipped}
          formulaFirst={formulaFirst}
          onFlip={() => setFlipped((f) => !f)}
          onPrev={() => go(index - 1)}
          onNext={() => go(index + 1)}
          onAgain={() => gradeCurrent("learning")}
          onKnown={() => gradeCurrent("known")}
          onExit={() => setView("home")}
        />
      ) : null}

      {view === "done" ? (
        <Done
          known={sessionKnown}
          again={sessionAgain}
          total={queue.length}
          onAgain={startSession}
          onHome={() => setView("home")}
        />
      ) : null}
    </div>
  );
}

function Home({
  subjects,
  yields,
  poolSize,
  formulaFirst,
  counts,
  onToggleSubject,
  onToggleYield,
  onFormulaFirst,
  onStart,
  onReset,
}: {
  subjects: Set<Subject>;
  yields: Set<YieldLevel>;
  poolSize: number;
  formulaFirst: boolean;
  counts: { known: number; learning: number; total: number };
  onToggleSubject: (id: Subject) => void;
  onToggleYield: (id: YieldLevel) => void;
  onFormulaFirst: (v: boolean) => void;
  onStart: () => void;
  onReset: () => void;
}) {
  return (
    <main className="flex flex-1 flex-col gap-8">
      <p className="max-w-xl text-base leading-relaxed text-muted">
        Flip cards until the high-yield equations sit in muscle memory. Filter the
        stack, then grade each card as you go — progress stays on this device.
      </p>

      <section>
        <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
          Subject
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {SUBJECTS.map((s) => {
            const on = subjects.has(s.id);
            const n = CARDS.filter((c) => c.subject === s.id).length;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => onToggleSubject(s.id)}
                className={cn(
                  "rounded-2xl px-4 py-4 text-left transition-shadow duration-150",
                  on
                    ? "bg-surface shadow-[var(--shadow-border-hover)]"
                    : "bg-bg shadow-[var(--shadow-border)] opacity-70",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-lg text-fg">{s.label}</span>
                  <span className="tabular-nums text-sm text-muted">{n}</span>
                </div>
                <p className="mt-1 text-sm text-muted">{s.blurb}</p>
              </button>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
          Yield
        </h2>
        <div className="flex flex-wrap gap-2">
          {YIELDS.map((y) => {
            const on = yields.has(y.id);
            return (
              <button
                key={y.id}
                type="button"
                onClick={() => onToggleYield(y.id)}
                className={cn(
                  "h-11 rounded-full px-4 text-sm font-medium transition-colors",
                  on ? "bg-primary text-primary-fg" : "bg-surface text-muted",
                )}
              >
                {y.label}
              </button>
            );
          })}
        </div>
      </section>

      <section className="flex flex-col gap-4 rounded-2xl bg-surface p-4 shadow-[var(--shadow-border)] sm:flex-row sm:items-center sm:justify-between">
        <label className="flex cursor-pointer items-center gap-3 text-sm text-fg">
          <input
            type="checkbox"
            checked={formulaFirst}
            onChange={(e) => onFormulaFirst(e.target.checked)}
            className="size-4 accent-primary"
            suppressHydrationWarning
          />
          Show the formula first (name the equation)
        </label>
        <p className="text-sm text-muted">
          {counts.learning} still learning · {poolSize} in this stack
        </p>
      </section>

      <div className="mt-auto flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button size="lg" className="min-h-12 flex-1 sm:flex-none" onClick={onStart} disabled={poolSize === 0}>
          <Shuffle className="size-4" />
          Shuffle {poolSize} cards
        </Button>
        <Button variant="outline" size="lg" onClick={onReset}>
          <Trash2 className="size-4" />
          Reset progress
        </Button>
      </div>
    </main>
  );
}

function Study({
  card,
  index,
  total,
  remaining,
  flipped,
  formulaFirst,
  onFlip,
  onPrev,
  onNext,
  onAgain,
  onKnown,
  onExit,
}: {
  card: Card;
  index: number;
  total: number;
  remaining: number;
  flipped: boolean;
  formulaFirst: boolean;
  onFlip: () => void;
  onPrev: () => void;
  onNext: () => void;
  onAgain: () => void;
  onKnown: () => void;
  onExit: () => void;
}) {
  const pct = Math.round(((index) / total) * 100);

  return (
    <main className="flex flex-1 flex-col gap-6">
      <div className="flex items-center justify-between gap-3">
        <Button variant="ghost" onClick={onExit} className="pl-2">
          <ChevronLeft className="size-4" />
          Deck
        </Button>
        <p className="tabular-nums text-sm text-muted">
          {index + 1} / {total}
          <span className="ml-2 hidden sm:inline">· {remaining} left</span>
        </p>
        <span className="w-16" />
      </div>

      <div className="h-1 overflow-hidden rounded-full bg-surface-2">
        <div
          className="h-full bg-primary transition-[width] duration-200 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>

      <FlashCard card={card} flipped={flipped} formulaFirst={formulaFirst} onFlip={onFlip} />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Button variant="outline" onClick={onPrev} disabled={index === 0}>
          <ChevronLeft className="size-4" />
          Back
        </Button>
        <Button variant="outline" onClick={onNext}>
          Skip
          <ChevronRight className="size-4" />
        </Button>
        <Button variant="again" onClick={onAgain}>
          <RotateCcw className="size-4" />
          Again
        </Button>
        <Button variant="known" onClick={onKnown}>
          <Check className="size-4" />
          Got it
        </Button>
      </div>

      <p className="text-center text-xs text-muted">
        Space to flip · 1 again · 2 got it · arrows to move
      </p>
    </main>
  );
}

function Done({
  known,
  again,
  total,
  onAgain,
  onHome,
}: {
  known: number;
  again: number;
  total: number;
  onAgain: () => void;
  onHome: () => void;
}) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 py-10 text-center">
      <Layers className="size-10 text-primary" />
      <h2 className="font-display text-3xl text-fg">Stack complete</h2>
      <p className="max-w-md text-muted">
        You marked <span className="tabular-nums text-fg">{known}</span> as known and{" "}
        <span className="tabular-nums text-fg">{again}</span> to review, out of{" "}
        <span className="tabular-nums text-fg">{total}</span>.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button size="lg" onClick={onAgain}>
          <Shuffle className="size-4" />
          Shuffle again
        </Button>
        <Button size="lg" variant="outline" onClick={onHome}>
          <BookOpen className="size-4" />
          Change filters
        </Button>
      </div>
    </main>
  );
}
