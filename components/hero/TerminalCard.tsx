"use client";

import { useEffect, useRef, useState } from "react";
import { onHeroStart } from "@/lib/heroSignal";
import { terminalLines } from "@/lib/data";

interface Line {
  text: string;
  kind: "prompt" | "output";
}

const SCRIPT: Line[] = terminalLines.flatMap((l) => [
  { text: l.prompt, kind: "prompt" as const },
  { text: l.output, kind: "output" as const },
]);

export default function TerminalCard({ className = "" }: { className?: string }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [typing, setTyping] = useState("");
  const [done, setDone] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setLines(SCRIPT);
      setDone(true);
      return;
    }

    const cleanup = onHeroStart(() => {
      let lineIdx = 0;

      const typeLine = () => {
        if (lineIdx >= SCRIPT.length) {
          setDone(true);
          return;
        }
        const line = SCRIPT[lineIdx];

        if (line.kind === "output") {
          timers.current.push(
            window.setTimeout(() => {
              setLines((prev) => [...prev, line]);
              lineIdx++;
              typeLine();
            }, 260),
          );
          return;
        }

        let charIdx = 0;
        const typeChar = () => {
          charIdx++;
          setTyping(line.text.slice(0, charIdx));
          if (charIdx < line.text.length) {
            timers.current.push(window.setTimeout(typeChar, 36));
          } else {
            timers.current.push(
              window.setTimeout(() => {
                setTyping("");
                setLines((prev) => [...prev, line]);
                lineIdx++;
                typeLine();
              }, 180),
            );
          }
        };
        timers.current.push(window.setTimeout(typeChar, 700));
      };

      typeLine();
    });

    const saved = timers.current;
    return () => {
      cleanup();
      saved.forEach(clearTimeout);
    };
  }, []);

  return (
    <div
      className={`rounded-lg border border-hairline bg-white/[0.03] p-5 backdrop-blur-md ${className}`}
    >
      <div className="mb-3 flex items-center gap-1.5" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-acid/60" />
        <span className="mono-label ml-2 text-muted">hari@chennai:~</span>
      </div>
      <div className="min-h-[96px] font-mono text-[12px] leading-relaxed md:text-[13px]">
        {lines.map((line, i) => (
          <p key={i} className={line.kind === "prompt" ? "text-paper" : "text-muted"}>
            {line.kind === "output" ? (
              <>
                <span className="text-acid">&gt;</span>
                {line.text.slice(1)}
              </>
            ) : (
              line.text
            )}
          </p>
        ))}
        {!done && <p className="caret text-paper">{typing}</p>}
        {done && <p className="caret text-paper" aria-hidden="true" />}
      </div>
    </div>
  );
}
