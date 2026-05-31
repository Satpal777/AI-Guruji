"use client";

import React, { useEffect, useState } from "react";

const suggestions = ["Explain a concept", "Draft a message", "Plan my week"];

export default function ChatStage() {
  const [prompt, setPrompt] = useState("");
  const [isThinking, setIsThinking] = useState(false);

  useEffect(() => {
    const handlePrompt = (event: Event) => {
      const nextPrompt = (event as CustomEvent<string>).detail;
      setPrompt(nextPrompt);
      document.getElementById("prompt")?.focus();
    };

    window.addEventListener("set-chat-prompt", handlePrompt);
    return () => window.removeEventListener("set-chat-prompt", handlePrompt);
  }, []);

  const handleSubmit = () => {
    if (!prompt.trim()) {
      document.getElementById("prompt")?.focus();
      return;
    }

    setIsThinking(true);
    window.setTimeout(() => setIsThinking(false), 900);
  };

  return (
    <div className="chat-stage relative z-10 mx-auto w-full max-w-[640px] fade-in-up delay-200 lg:mr-0">
      <div className="solid-panel relative overflow-hidden rounded-2xl bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface-soft px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="chat-status-dot size-2.5 rounded-full bg-accent" />
            <span className="text-sm font-bold text-foreground">AI Guruji chat</span>
          </div>
          <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-muted">
            Ready in seconds
          </span>
        </div>
        <div className="relative space-y-5 bg-surface p-5 sm:p-6">
          <div className="chat-message ml-auto max-w-[86%] rounded-2xl rounded-tr-md bg-navy px-5 py-4 text-sm font-semibold leading-relaxed text-white">
            Help me turn a rough idea into a practical launch plan.
          </div>
          <div className="chat-message max-w-[92%] rounded-2xl rounded-tl-md border border-border bg-surface-soft px-5 py-4 text-sm font-medium leading-relaxed text-foreground">
            Start with the user, the first promise, and one measurable outcome.
            I can shape a roadmap, write the first announcement, and list the
            tradeoffs before you commit.
          </div>
          <div className="grid gap-3 pt-2 sm:grid-cols-3">
            {suggestions.map((item) => (
              <button
                type="button"
                onClick={() => setPrompt(item)}
                className="intent-chip rounded-xl border border-border bg-white px-4 py-3 text-left text-xs font-bold text-foreground transition hover:border-accent hover:bg-surface-soft focus:outline-none focus:ring-2 focus:ring-accent"
                key={item}
              >
                {item}
                <div className="mt-3 h-1 overflow-hidden rounded-full bg-border">
                  <div className="h-full w-2/3 rounded-full bg-accent" />
                </div>
              </button>
            ))}
          </div>
          <form
            id="start"
            className="mt-4 rounded-2xl border border-border bg-white p-2 transition focus-within:border-accent focus-within:ring-2 focus-within:ring-accent"
            onSubmit={(event) => {
              event.preventDefault();
              handleSubmit();
            }}
          >
            <label className="sr-only" htmlFor="prompt">
              Ask AI Guruji
            </label>
            <div className="flex items-center gap-3">
              <input
                aria-describedby="prompt-empty"
                className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm font-semibold text-foreground outline-none placeholder:text-muted"
                id="prompt"
                name="prompt"
                onChange={(event) => setPrompt(event.target.value)}
                placeholder="Ask in English or Hindi..."
                type="text"
                value={prompt}
              />
              <button
                className="motion-button shrink-0 rounded-full bg-primary px-5 py-3 text-sm font-bold text-white hover:bg-primary-strong focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-white disabled:cursor-not-allowed disabled:bg-muted"
                disabled={isThinking}
                type="submit"
              >
                {isThinking ? "Thinking" : "Ask"}
              </button>
            </div>
            {!prompt ? (
              <p className="px-4 pb-2 text-xs font-medium text-muted" id="prompt-empty">
                Try a question, a draft, a study topic, or a decision you need
                to make.
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </div>
  );
}
