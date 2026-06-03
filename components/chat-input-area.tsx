import React, { useState } from "react";
import { MotionButton } from "./motion-button";

export default function ChatInputArea({
  onSendMessage,
  isThinking,
}: {
  onSendMessage: (message: string) => void;
  isThinking: boolean;
}) {
  const [prompt, setPrompt] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isThinking) return;
    onSendMessage(prompt);
    setPrompt("");
  };

  return (
    <div className="shrink-0 border-t border-border bg-surface/90 px-4 py-4 md:px-8">
      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-3xl rounded-2xl border border-border bg-white p-2 transition focus-within:border-accent focus-within:ring-2 focus-within:ring-accent focus-within:ring-offset-2"
      >
        <label className="sr-only" htmlFor="prompt">
          Send a message
        </label>
        <div className="flex items-end gap-2 sm:gap-3">
          <textarea
            id="prompt"
            name="prompt"
            className="max-h-32 min-w-0 flex-1 resize-none bg-transparent px-4 py-3 text-sm font-semibold text-foreground outline-none placeholder:text-muted"
            placeholder="Ask in English or Hindi..."
            rows={1}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
          />
          <MotionButton
            className="mb-1 mr-1 flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-bold text-white hover:bg-primary-strong focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-white disabled:cursor-not-allowed disabled:bg-muted sm:px-5"
            disabled={isThinking || !prompt.trim()}
            type="submit"
          >
            {isThinking ? (
              <>
                <span className="size-4 animate-spin rounded-full border-2 border-white/20 border-t-white" />
                Thinking
              </>
            ) : (
              "Send"
            )}
          </MotionButton>
        </div>
      </form>
      <div className="mx-auto mt-3 max-w-3xl text-center">
        <p className="text-xs font-medium text-muted">
          AI Guruji can make mistakes. Consider verifying important information.
        </p>
      </div>
    </div>
  );
}
