import katex from "katex";
import { cn } from "@/lib/utils";

export function MathBlock({ latex, className }: { latex: string; className?: string }) {
  const html = katex.renderToString(latex, {
    displayMode: true,
    throwOnError: false,
    strict: "ignore",
    output: "html",
  });
  return (
    <div
      className={cn("katex-host w-full overflow-x-auto", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function MathInline({ latex }: { latex: string }) {
  const html = katex.renderToString(latex, {
    displayMode: false,
    throwOnError: false,
    strict: "ignore",
    output: "html",
  });
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}
