import React from "react";
import { NeuralMap } from "./icons";

export default function ChatStage() {
  return (
    <div className="chat-stage relative mx-auto w-full max-w-[640px] lg:mr-0">
      <div className="aura aura-accent absolute -left-8 top-10 hidden h-28 w-28 rounded-full bg-accent/30 blur-3xl sm:block" />
      <div className="aura aura-primary absolute -right-10 bottom-10 hidden h-36 w-36 rounded-full bg-primary/25 blur-3xl sm:block" />
      <div className="chat-panel relative overflow-hidden rounded-[1rem] border border-border bg-surface shadow-[0_8px_24px_oklch(0_0_0_/_0.08)]">
        <NeuralMap />
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-2">
            <span className="chat-status-dot size-2.5 rounded-full bg-accent" />
            <span className="text-sm font-medium">Guruiji chat</span>
          </div>
          <span className="rounded-full bg-foreground px-3 py-1 text-xs font-medium text-background">
            Online
          </span>
        </div>
        <div className="relative space-y-4 p-4 sm:p-6">
          <div className="chat-message message-user ml-auto max-w-[82%] rounded-[0.875rem] bg-foreground px-4 py-3 text-sm leading-6 text-background">
            Help me plan a productive week and draft a polite client update.
          </div>
          <div className="chat-message message-assistant max-w-[88%] rounded-[0.875rem] border border-border bg-background px-4 py-3 text-sm leading-6 text-foreground">
            Here is a simple plan: choose three outcomes, protect two deep-work blocks,
            then send this update by 4 PM.
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {["Explain", "Draft", "Plan"].map((item) => (
              <div
                className="intent-chip rounded-[0.75rem] bg-background px-3 py-3 text-sm font-medium text-foreground"
                key={item}
              >
                {item}
                <div className="mt-2 h-1.5 rounded-full bg-border">
                  <div className="progress-fill h-full w-2/3 rounded-full bg-primary" />
                </div>
              </div>
            ))}
          </div>
          <form id="start" className="prompt-form flex items-center gap-2 rounded-full border border-border bg-background p-2">
            <label className="sr-only" htmlFor="prompt">
              Ask AI Guruiji
            </label>
            <input
              className="min-w-0 flex-1 bg-transparent px-3 text-sm text-foreground outline-none placeholder:text-muted"
              id="prompt"
              name="prompt"
              placeholder="Ask about anything..."
              type="text"
            />
            <button
              className="motion-button shrink-0 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-strong focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
              type="button"
            >
              Ask
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
