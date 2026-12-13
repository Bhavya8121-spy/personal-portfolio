"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

const HELP_OUTPUT = [
  "Available commands:",
  "",
  "  home      - Go to main page",
  "  scroll    - Scroll down to explore",
  "  contact   - Go to contact page",
  "  projects  - View my projects",
  "  about     - Read about me",
  "  now       - What I'm up to",
  "  clear     - Clear terminal",
  "  help      - Show this help",
];

const COMMANDS: Record<string, { output: string[], action?: () => void; href?: string }> = {
  help: { output: HELP_OUTPUT },
  home: { output: ["Navigating to home..."], href: "/" },
  scroll: { output: ["Scrolling down..."], action: () => window.scrollBy({ top: window.innerHeight, behavior: "auto" }) },
  contact: { output: ["Opening contact page..."], href: "/contact" },
  projects: { output: ["Loading projects..."], href: "/projects" },
  about: { output: ["Loading about page..."], href: "/about" },
  now: { output: ["Loading now page..."], href: "/now" },
  clear: { output: [] },
};

export function InteractiveTerminal({
  className,
  autoRun = "help",
}: {
  className?: string;
  autoRun?: string;
}) {
  const router = useRouter();
  const [lines, setLines] = useState<Array<{ id: number; type: "input" | "output"; content: string; isTyping?: boolean }>>([]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const started = useRef(false);
  const counter = useRef(0);

  const executeCommand = useCallback((value: string) => {
    const cmd = value.trim().toLowerCase();
    if (!cmd) return;
    setHistory(prev => [...prev.slice(-49), cmd]);
    setHistoryIndex(-1);
    setInput("");
    if (cmd === "clear") {
      setLines([]);
      return;
    }
    const command = Object.hasOwn(COMMANDS, cmd) ? COMMANDS[cmd] : undefined;
    const output = command?.output ?? [`Unknown command: ${cmd}`, "Type 'help' for available commands"];
    const added = [
      { id: ++counter.current, type: "input" as const, content: `bhavya@portfolio:~$ ${cmd}` },
      ...output.map(content => ({ id: ++counter.current, type: "output" as const, content })),
    ];
    setLines(prev => [...prev, ...added].slice(-150));
    command?.action?.();
    if (command?.href) router.push(command.href);
  }, [router]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") executeCommand(input);
    if (e.key === "Tab" && !e.shiftKey && input.trim()) {
      const matches = Object.keys(COMMANDS).filter(cmd => cmd.startsWith(input.trim().toLowerCase()));
      if (matches.length === 1 && matches[0] !== input) {
        e.preventDefault();
        setInput(matches[0]);
      }
    }
    if (history.length && (e.key === "ArrowUp" || e.key === "ArrowDown")) {
      e.preventDefault();
      const step = e.key === "ArrowUp" ? 1 : -1;
      const index = Math.max(-1, Math.min(history.length - 1, historyIndex + step));
      setHistoryIndex(index);
      setInput(index === -1 ? "" : history[history.length - 1 - index]);
    }
  };

  useEffect(() => {
    if (!started.current && autoRun) {
      started.current = true;
      executeCommand(autoRun);
    }
  }, [autoRun, executeCommand]);

  useEffect(() => {
    const body = outputRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [lines]);

  return (
    <div
      className={cn(
        "font-mono text-sm bg-[#0d1117] border border-[var(--border)] rounded-xl overflow-hidden",
        className
      )}
      onClick={() => document.activeElement instanceof HTMLInputElement || inputRef.current?.focus()}
    >
      {/* Terminal header */}
      <div className="flex items-center gap-2 px-4 py-3 bg-[var(--muted)]/50 border-b border-[var(--border)]">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/60" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
          <div className="w-3 h-3 rounded-full bg-green-500/60" />
        </div>
        <span className="font-sans text-xs text-muted-foreground ml-4">terminal</span>
        <span className="font-sans text-xs text-muted-foreground ml-auto">Tab to complete</span>
      </div>

      {/* Terminal body */}
      <div ref={outputRef} className="p-4 h-[360px] overflow-y-auto">
        <div role="log" className="space-y-1">
          {lines.map((line) => (
            <div
              key={line.id}
              className={cn(
                "whitespace-pre-wrap break-words transition-opacity",
                line.type === "input" && "text-green-400",
                line.type === "output" && "text-muted-foreground",
                line.isTyping && "animate-pulse"
              )}
            >
              {line.content}
            </div>
          ))}
        </div>

        {/* Input line */}
        <div className="flex items-baseline gap-2 mt-2">
          <span className="text-green-400 whitespace-nowrap"><span className="hidden sm:inline">bhavya@portfolio:</span>~$</span>
          <input
            ref={(el) => { inputRef.current = el; }}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="min-w-0 flex-1 bg-transparent border-none outline-none text-white caret-[var(--accent)]"
            placeholder="Type a command"
            aria-label="Terminal command"
            spellCheck={false}
            autoComplete="off"
          />
          <span className="text-[var(--accent)] animate-pulse">▋</span>
        </div>
      </div>
    </div>
  );
}