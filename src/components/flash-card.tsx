import { RotateCcw } from "lucide-react";
import type { Card } from "@/data/cards";
import { MathBlock, MathInline } from "@/components/math";
import { cn } from "@/lib/utils";

const YIELD_LABEL: Record<Card["yield"], string> = {
  high: "High-yield",
  mid: "Mid-yield",
  low: "Low-yield",
  conceptual: "Conceptual",
  rare: "Rarely tested",
};

const SUBJECT_LABEL: Record<Card["subject"], string> = {
  chem: "General Chemistry",
  physics: "Physics",
  biochem: "Biochemistry",
  constants: "Constants",
};

export function FlashCard({
  card,
  flipped,
  formulaFirst,
  onFlip,
}: {
  card: Card;
  flipped: boolean;
  formulaFirst: boolean;
  onFlip: () => void;
}) {
  const showBack = flipped;
  const promptIsFormula = formulaFirst;

  return (
    <button
      type="button"
      onClick={onFlip}
      aria-pressed={flipped}
      aria-label={flipped ? "Hide answer" : "Reveal answer"}
      className="group w-full text-left"
    >
      <div
        className={cn(
          "paper-card relative mx-auto min-h-[340px] w-full max-w-2xl rounded-[1.75rem] p-6 sm:min-h-[380px] sm:p-8",
          "transition-transform duration-200 ease-out group-hover:-translate-y-0.5",
        )}
      >
        <div className="absolute left-6 right-6 top-5 flex items-center justify-between gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-soft">
          <span>{SUBJECT_LABEL[card.subject]}</span>
          <span
            className={cn(
              "rounded-full px-2.5 py-1 tracking-[0.12em]",
              card.yield === "high" && "bg-yield-high/15 text-yield-high",
              card.yield === "mid" && "bg-yield-mid/20 text-ink",
              card.yield === "low" && "bg-yield-low/15 text-sage",
              card.yield === "conceptual" && "bg-yield-conceptual/20 text-ink-soft",
              card.yield === "rare" && "bg-yield-rare/20 text-ink-soft",
            )}
          >
            {YIELD_LABEL[card.yield]}
          </span>
        </div>

        <div className="flex min-h-[280px] flex-col justify-center pt-8 sm:min-h-[310px]">
          {!showBack ? (
            promptIsFormula ? (
              <MathBlock latex={card.latex} className="text-ink" />
            ) : (
              <div>
                <p className="font-display text-2xl font-medium leading-snug text-ink sm:text-3xl">
                  {card.name}
                </p>
                <p className="mt-3 max-w-prose text-base leading-relaxed text-ink-soft">
                  {card.prompt}
                </p>
              </div>
            )
          ) : (
            <div className="space-y-5">
              {promptIsFormula ? (
                <div>
                  <p className="font-display text-2xl font-medium leading-snug text-ink sm:text-3xl">
                    {card.name}
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-ink-soft">{card.prompt}</p>
                </div>
              ) : (
                <MathBlock latex={card.latex} />
              )}
              <ul className="space-y-1.5 border-t border-ink/10 pt-4 text-sm text-ink-soft">
                {card.variables.map((v) => (
                  <li key={v.symbol} className="flex flex-wrap gap-x-2 gap-y-0.5">
                    <span className="min-w-16 font-medium text-ink">
                      <MathInline latex={v.symbol} />
                    </span>
                    <span>{v.meaning}</span>
                  </li>
                ))}
              </ul>
              {card.note ? (
                <p className="text-sm italic text-ink-soft">{card.note}</p>
              ) : null}
            </div>
          )}
        </div>

        <div className="mt-2 flex items-center justify-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-ink-soft/80">
          <RotateCcw className="size-3.5" />
          {showBack ? "Tap to hide" : "Tap to reveal"}
        </div>
      </div>
    </button>
  );
}
