"use client";

import { useEffect, useState } from "react";

const LINES = [
  "$ whoami",
  "kelvin — web developer & cyber security enthusiast",
  "$ cat focus.txt",
  "web development · database · network security · CTF",
  "$ status",
  "lulusan RPL, siap kerja / pekerja. sedang online.",
];

export default function TerminalBoot() {
  const [visibleLines, setVisibleLines] = useState<string[]>([]);
  const [charIndex, setCharIndex] = useState(0);
  const [lineIndex, setLineIndex] = useState(0);

  useEffect(() => {
    if (lineIndex >= LINES.length) return;

    const current = LINES[lineIndex];
    if (charIndex <= current.length) {
      const timeout = setTimeout(() => {
        setVisibleLines((prev) => {
          const copy = [...prev];
          copy[lineIndex] = current.slice(0, charIndex);
          return copy;
        });
        setCharIndex((c) => c + 1);
      }, 22);
      return () => clearTimeout(timeout);
    } else {
      const pause = setTimeout(() => {
        setLineIndex((l) => l + 1);
        setCharIndex(0);
      }, 260);
      return () => clearTimeout(pause);
    }
  }, [charIndex, lineIndex]);

  return (
    <div className="terminal-window w-full max-w-md rounded-md px-4 py-3 font-mono text-[12.5px] leading-relaxed text-[#E7E1CE] sm:text-sm">
      <div className="mb-2 flex items-center gap-1.5 border-b border-white/10 pb-2">
        <span className="h-2.5 w-2.5 rounded-full bg-rust" />
        <span className="h-2.5 w-2.5 rounded-full bg-mustard" />
        <span className="h-2.5 w-2.5 rounded-full bg-pine" />
        <span className="ml-2 text-[10px] uppercase tracking-widest text-white/40">
          session — kelvin.sh
        </span>
      </div>
      <div className="min-h-[132px]">
        {LINES.map((_, i) => (
          <p
            key={i}
            className={
              i % 2 === 0
                ? "text-mustard"
                : "text-[#E7E1CE]"
            }
          >
            {visibleLines[i]}
            {i === lineIndex && <span className="dot-blink" />}
          </p>
        ))}
      </div>
    </div>
  );
}
